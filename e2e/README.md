# Testes E2E

```bash
pnpm test:e2e          # sem API real: BFF mockado (o mesmo que roda no CI)
```

## Escrita contra a API real

Os testes de `crud.spec.ts` gravam dados. Rode-os no ambiente descartável, com os
containers da API local (MySQL e Redis) no ar:

```bash
e2e/env.sh up
API_URL=http://localhost:8106 E2E_API_URL=http://localhost:8106 E2E_WRITE=1 \
  E2E_EMAIL=company.admin@piuba.com E2E_MASTER_EMAIL=master.admin@piuba.com \
  E2E_PASSWORD=password123 pnpm exec playwright test crud.spec.ts --workers=1
e2e/env.sh down
```

`API_URL` é a API que o front usa; `E2E_API_URL`, a que o teste consulta para conferir o
que foi gravado. As duas precisam apontar para o mesmo ambiente. A senha é a pública do
seeder, válida só fora de produção.
