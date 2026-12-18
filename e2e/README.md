# Testes E2E

```bash
pnpm test:e2e          # sem API real: BFF mockado (o mesmo que roda no CI)
```

## Escrita contra a API real

Os testes de `crud.spec.ts` gravam dados; parte de `login`, `navigation` e
`password-recovery` também precisa da API (`E2E_BACKEND=1`). Rode-os no ambiente descartável, com os
containers da API local (MySQL e Redis) no ar:

```bash
e2e/env.sh up
API_URL=http://localhost:8106 E2E_API_URL=http://localhost:8106 E2E_WRITE=1 E2E_BACKEND=1 \
  E2E_EMAIL=company.admin@piuba.com E2E_MASTER_EMAIL=master.admin@piuba.com \
  E2E_PASSWORD=password123 pnpm exec playwright test \
  crud login navigation password-recovery --workers=1
e2e/env.sh down
```

`API_URL` é a API que o front usa; `E2E_API_URL`, a que o teste consulta para conferir o
que foi gravado. As duas precisam apontar para o mesmo ambiente. A senha é a pública do
seeder, válida só fora de produção.

### Sem os containers locais

`E2E_STANDALONE=1` faz o script criar rede, MySQL e Redis próprios e usar o código que está
na imagem (`E2E_API_IMAGE`), que você constrói a partir do repositório da API.

### No CI

O workflow `e2e-write.yml` faz isso a cada PR. Ele precisa do secret `API_REPO_TOKEN`
(leitura no repositório da API) e falha sem ele. A variável `E2E_API_REF` escolhe a versão da API; o
padrão é `feat/api-app-mobile`, porque o contrato que os testes usam ainda não está na
`main` dela.

