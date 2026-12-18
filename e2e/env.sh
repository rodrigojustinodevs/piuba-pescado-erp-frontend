#!/usr/bin/env bash
# Ambiente descartável para os testes de escrita: banco próprio, API própria e plano enterprise.
# Uso: e2e/env.sh up | down
# Padrão: usa o MySQL e o Redis da API local e monta o código de E2E_API_DIR.
# E2E_STANDALONE=1 (CI): cria rede, MySQL e Redis próprios e usa o código da imagem.
set -euo pipefail

STANDALONE=${E2E_STANDALONE:-}
if [ -n "$STANDALONE" ]; then
  E2E_NETWORK=piuba-e2e-net
  E2E_MYSQL_CONTAINER=piuba-e2e-mysql
  E2E_REDIS_CONTAINER=piuba-e2e-redis
fi

API_DIR=${E2E_API_DIR:-/var/www/piuba-pescados-app}
IMAGE=${E2E_API_IMAGE:-api-piuba-pescados}
NETWORK=${E2E_NETWORK:-piuba-pescados-app_api-piuba-pescados}
MYSQL=${E2E_MYSQL_CONTAINER:-piuba-pescados-mysql}
REDIS=${E2E_REDIS_CONTAINER:-api-piuba-pescados-redis}
PORT=${E2E_API_PORT:-8106}
# Nomes fixos de propósito: o script nunca pode apontar para o banco de desenvolvimento.
DB=piuba_e2e_front
NAME=piuba-e2e-api
PREFIX=e2efront_

root_sql() {
  docker exec -i "$MYSQL" sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -N "$@"' _ "$@"
}

flush_redis() {
  for n in 0 1; do
    docker exec "$REDIS" sh -c \
      "redis-cli -n $n --scan --pattern '${PREFIX}*' | xargs -r redis-cli -n $n del" >/dev/null
  done
}

artisan() {
  docker exec "$NAME" php artisan "$@" --force >/dev/null
}

down() {
  docker rm -f "$NAME" >/dev/null 2>&1 || true
  if [ -n "$STANDALONE" ]; then
    docker rm -f "$MYSQL" "$REDIS" >/dev/null 2>&1 || true
    docker network rm "$NETWORK" >/dev/null 2>&1 || true
    echo "Ambiente removido."
    return
  fi
  root_sql -e "DROP DATABASE IF EXISTS $DB"
  root_sql -e "REVOKE ALL PRIVILEGES ON $DB.* FROM \"\$(docker exec "$MYSQL" printenv MYSQL_USER)\"@\"%\"" \
    2>/dev/null || true
  flush_redis
  echo "Ambiente removido."
}

# Serviços e segredos descartáveis, gerados a cada execução.
start_services() {
  local password
  password=$(openssl rand -hex 16)
  docker network create "$NETWORK" >/dev/null
  docker run -d --name "$REDIS" --network "$NETWORK" redis:7 >/dev/null
  docker run -d --name "$MYSQL" --network "$NETWORK" -e MYSQL_ROOT_PASSWORD="$password" \
    -e MYSQL_USER=e2e -e MYSQL_PASSWORD="$password" mysql:8.0 >/dev/null
  # Por TCP: o servidor temporário da inicialização só atende pelo socket.
  for _ in $(seq 1 90); do
    docker exec "$MYSQL" sh -c \
      'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqladmin ping -h127.0.0.1 -uroot --silent' \
      >/dev/null 2>&1 && break
    sleep 2
  done
  API_ARGS=(-e APP_ENV=local -e APP_KEY="base64:$(openssl rand -base64 32)"
    -e JWT_SECRET="$(openssl rand -hex 32)" -e DB_CONNECTION=mysql -e DB_HOST="$MYSQL"
    -e DB_PORT=3306 -e DB_USERNAME=e2e -e DB_PASSWORD="$password" -e REDIS_CLIENT=predis
    -e FILESYSTEM_DISK=local)
}

up() {
  down >/dev/null
  # storage/app em memória: uploads dos testes não vão para o repositório da API.
  API_ARGS=(-v "$API_DIR":/var/www)
  if [ -n "$STANDALONE" ]; then start_services; fi
  local user
  user=$(docker exec "$MYSQL" printenv MYSQL_USER)
  root_sql -e "CREATE DATABASE $DB; GRANT ALL ON $DB.* TO '$user'@'%'"

  docker run -d --name "$NAME" --network "$NETWORK" "${API_ARGS[@]}" -w /var/www \
    --tmpfs /var/www/storage/app -p "127.0.0.1:$PORT:$PORT" \
    -e DB_DATABASE="$DB" -e QUEUE_CONNECTION=sync -e CACHE_STORE=redis -e REDIS_HOST="$REDIS" \
    -e REDIS_PREFIX="$PREFIX" -e CACHE_PREFIX="$PREFIX" -e SESSION_DRIVER=array \
    -e MAIL_MAILER=log -e BROADCAST_CONNECTION=log -e KAFKA_BROKERS=127.0.0.1:1 \
    -e ANTHROPIC_API_KEY=invalid -e ANTHROPIC_BASE_URL=http://127.0.0.1:1 \
    -e ASAAS_API_KEY=invalid -e ASAAS_BASE_URL=http://127.0.0.1:1 \
    --entrypoint php "$IMAGE" artisan serve --host=0.0.0.0 --port="$PORT" --no-reload >/dev/null

  artisan migrate
  artisan db:seed
  artisan db:seed --class=BillingCatalogSeeder

  root_sql "$DB" <<SQL
UPDATE users SET status = 'active';
UPDATE companies SET trial_ends_at = DATE_ADD(NOW(), INTERVAL 30 DAY);
INSERT INTO subscriptions
  (id, company_id, plan_id, plan_tier, billing_cycle, current_period_start, current_period_end,
   status, created_at, updated_at)
SELECT UUID(), c.id, p.id, 'enterprise', 'monthly', CURDATE() - INTERVAL 1 DAY,
       DATE_ADD(CURDATE(), INTERVAL 30 DAY), 'active', NOW(), NOW()
FROM companies c JOIN plans p ON p.code = 'enterprise'
WHERE NOT EXISTS (SELECT 1 FROM subscriptions s WHERE s.company_id = c.id);
SQL
  flush_redis
  echo "API de teste em http://localhost:$PORT (usuários do seeder, senha password123)."
}

case "${1:-}" in
  up) up ;;
  down) down ;;
  *) echo "uso: $0 up|down" >&2; exit 2 ;;
esac
