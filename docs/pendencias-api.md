# Pendências da API (para o time de backend)

17/12/2026. API no commit `4af691d`. Casos reproduzidos num banco descartável
(`e2e/env.sh up`), sem tocar no banco de desenvolvimento. O frontend não está bloqueado por
nenhum destes itens.

Ordem sugerida: 1, 2, 3, depois o restante.

## 1. CNPJ inválido responde 500

**Reproduzido.** `POST /api/admin/company` com `cnpj` `"123"` ou `"11.111.111/1111-11"`
responde `500`, com a mensagem `CNPJ must have 14 digits.` / `Invalid CNPJ: …`.

**Causa:** `CompanyStoreRequest` valida o CNPJ só como `required|string|unique`. A
`InvalidArgumentException` do value object `CNPJ` não é tratada.

**Esperado:** `422` com o erro no campo `cnpj`, em português. Vale conferir o
`CompanyUpdateRequest` e os outros value objects que lançam `InvalidArgumentException`
(e-mail, telefone, IDs, unidade, data de entrada).

## 2. Auditoria não grava registros com UUID

**Visto no log** (16/12) e no schema; não gerei um caso novo nesta rodada.

```
SQLSTATE[HY000]: 1366 Incorrect integer value: 'f27021da-…' for column 'auditable_id'
```

**Causa:** `2025_02_13_223611_create_audits_table.php` usa `morphs('auditable')` e
`unsignedBigInteger('user_id')`; as colunas são `bigint unsigned`, e os IDs são UUID.

**Esperado:** migration trocando `auditable_id` e `user_id` para `char(36)` (`uuidMorphs`).

## 3. Upgrade sem cadastro de cobrança responde 404

**Reproduzido.** Assinatura `starter` sem registro em `billing_customers`;
`PATCH /api/billing/subscription` com `{"plan_tier": "professional"}` responde
`404 Route not found.`

**Causa:** `ChangeSubscriptionUseCase::chargeProration` usa `firstOrFail()` no
`BillingCustomer`.

**Esperado:** criar o cadastro nesse momento (como na contratação) ou responder `422` dizendo
o que falta.

**Relacionado, reproduzido:** qualquer registro inexistente responde `Route not found.` (ex.:
`GET /api/company/tank/00000000-0000-0000-0000-000000000000`). O Laravel converte
`ModelNotFoundException` em `NotFoundHttpException` antes dos `renderable`, então o tratamento
específico no `Handler` provavelmente nunca é usado. Isso faz um erro de dado parecer erro de URL.

## 4. `notes: null` recusado ao editar sensor

**Reproduzido.** `PUT /api/company/sensor/{id}` com `"notes": null` responde
`422 The notes must be a string.`

**Causa:** a regra de edição é `['sometimes', 'string', 'max:2000']`; a de criação tem
`nullable`.

**Esperado:** adicionar `nullable`. Hoje o frontend omite o campo vazio, então **não há como
apagar uma observação existente**.

## 5. Seeders não montam um ambiente utilizável

- **Reproduzido:** os usuários do seeder nascem `pending` (default da coluna `users.status`) e
  precisam ser ativados à mão.
- **Conferido:** os 5 CNPJs de `CompanyRolesPermissionsSeeder` têm dígitos verificadores
  inválidos.
- **Lido no código:** `BillingCatalogSeeder` não é chamado pelo `DatabaseSeeder`, e os seeders
  não criam assinatura para as empresas.

O `e2e/env.sh` do frontend contorna os três com SQL; com os seeders corrigidos, essa parte sai.

## 6. Mensagens em inglês

`APP_LOCALE` é `pt_BR`, mas há textos fixos em inglês. Exemplos vistos:

- `The notes must be a string.` e `The battery level is required.` (mensagens de `FormRequest`)
- `CNPJ must have 14 digits.` (value objects)
- `Cannot transition purchase from [received] to [cancelled].` (também venda e assinatura)
- `Route not found.`
- respostas de sucesso, como `Successfully created`

## Observação à parte

No ambiente local, os containers `queue`, `billing-consumer`, `billing-notifications-consumer`
e `kafka` estão reiniciando em laço. No `queue` o erro é de conexão com o Redis
(`StreamInitException`). Não investiguei.
