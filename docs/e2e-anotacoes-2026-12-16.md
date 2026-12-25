# Anotações do teste E2E (16/12/2026)

Nenhum código foi alterado. Frontend `8e43a91` contra a API local `4af691d`.

**Ambiente:** banco isolado e descartável (`piuba_e2e_front`), com todas as migrations, seeds e um plano `enterprise` criado à mão. O banco de desenvolvimento não recebeu gravações.

**Serviços externos:** na segunda rodada, IA (Anthropic) e pagamento (Asaas) apontaram para um simulador local. O que vale para eles é o contrato entre app e API, não a integração real.

**Método:** varredura das páginas com `company_admin`, `manager`, `operator` e `master_admin`; formulários, detalhes, edição e exclusão pela UI (robô); chamadas diretas ao BFF para os contratos.

## Bloqueadores (o usuário não consegue concluir a ação)

| # | Onde | O que acontece | Causa provável |
|---|---|---|---|
| 1 | Transação financeira: editar e excluir (detalhe por id também) | 404 `Route not found` | `app/api/company/financial-transactions/[id]/route.ts` chama `/financial-transactions/{id}`; a API usa o singular `/financial-transaction/{id}` |
| 2 | Movimentação de estoque | 404 `Route not found` | `app/api/company/stocks/[id]/movements/route.ts` chama `POST /stock/{id}/movements`; a API tem `POST /stocks/movements` (sem id) |
| 3 | Editar tanque | "Salvar" não faz nada, sem mensagem | A API devolve `company` só com `name`; `TankDialog.tsx:51` fica com `companyId: ''` e o schema barra em silêncio |
| 4 | Editar alimentação | "Selecione um item da lista" no insumo; nada é enviado | A API devolve `stock: {id:"", name:""}`; `FeedingDialog.tsx:91` não recupera o `supplyId` |
| 5 | Editar usuário sem cargo | "Invalid option: expected one of…" | `position` opcional no zod não aceita o valor vazio/nulo vindo da API (`user/schemas.ts:16`) |
| 6 | Editar sensor sem observações | 422 `The notes must be a string` | `SensorDialog.tsx:254` envia `notes: null`; a API aceita nulo ao criar, mas não ao editar (ou ajustar na API) |
| 7 | Nova compra sem mexer em "Forma de pagamento" | 422 `Forma de pagamento inválida` | Valor inicial `'boleto'` (`PurchaseForm.tsx:165`); a API e as opções usam `bank_slip`. A tela mostra "Boleto", então o erro não faz sentido para o usuário |
| 8 | **Seletor de empresa não aparece**; e-mail do usuário chega `null` | Usuário com duas empresas não consegue trocar | `app/api/auth/route.ts:92-96` passa o envelope `{status, response}` de `/api/auth/me` direto para `normalizeAuthUser`, sem abrir `response`. Nome e perfil vêm só do JWT; `companies` e `email` se perdem. **Prioridade alta** |
| 9 | Fotos no cadastro de tanque | O usuário escolhe até 4 imagens, vê a prévia e elas são descartadas | `TankUpsertForm.tsx:59`: o estado `photos` nunca entra no envio |

## Enums desalinhados com a API (opção aparece na tela e dá 422)

| Campo | Frontend oferece e a API recusa | API aceita e o frontend não oferece |
|---|---|---|
| Tipo de cultivo (lote) | `broodstock`, `larviculture` | `rearing` |
| Categoria de insumo | `medicine`, `supplement`, `chemical` | `fertilizer`, `probiotic`, `packaging`, `finished_product` |
| Destino da despesca | `processing_plant` ("Frigorífico"), `other` | `processing`, `restaurant`, `live_market`, `internal` |
| Tipo de sensor | `dissolved_oxygen`, `etc` ("Outros") | (o correto para oxigênio é `oxygen`) |

`daycare` e `nursery` são aceitos no cultivo (ambos retornam 200).

## Problemas de dados e exibição

10. **Detalhe da venda** mostra "Peso total NaN kg" e "Preço por kg R$ NaN" (`SaleDetailsDialog.tsx:63-66`). A resposta da API não traz esses campos no nível que o mapper lê; `batchId` também volta `null`.
11. **Paginação ignorada:** `tanks`, `batches`, `users` e `alerts` devolvem tudo (até 25) mesmo pedindo 1 item. Pelo menos em tanques e lotes o BFF envia `limit`, e a API espera `perPage`/`per_page`. Com mais de 25 registros, selects que pedem 100 ou 1000 devem vir cortados.
12. **Botão "Receber" nos detalhes da compra nunca aparece:** checa status `confirmed`, que não existe na API (`PurchaseDetailsDialog.tsx:171`, `PurchaseDetailView.tsx:103`). Pela lista funciona.
13. **Compra já recebida** ainda oferece Editar e Excluir; a API recusa os dois com 422, um deles em inglês (`Cannot transition purchase from [received] to [cancelled]`). O mesmo vale para excluir venda confirmada.
14. **Detalhe do lote** mostra o cultivo sem tradução (`growout`).
15. **Obrigatórios sem marcação:** "Responsável" (local de estoque) e "Nome do contato" (fornecedor) são exigidos pela API e não têm `*`.
16. **`/company/sensors/create`** não tem nome, número de série, bateria, unidade e última leitura, então sempre dá 422. O botão "Novo Sensor" usa o modal, que está completo: remover ou completar a página.
17. **Perfil `operator`** acessa Usuários, Categorias financeiras, Transações e Relatório financeiro e recebe 403 com "Erro ao carregar…", em vez de "sem acesso" ou menu oculto.
18. **`master_admin` sem empresa** dispara `GET /api/company/settings` e recebe 422 em toda entrada.
19. **Sair pode mostrar "sessão encerrada":** o logout termina em `/login?reason=session_ended` (3 de 3 repetições do teste), porque consultas ainda em andamento recebem 401.
20. **Perfil `guest`** entra no dashboard e recebe 403 em tanques, lotes, alimentações e qualidade da água, sem tela de "sem acesso".

## Menores

- `/api/auth/` e `/api/company/batches/` são chamados com barra final e geram redirect 308 a cada requisição (`batchService.ts:58`).
- Erro de hidratação em `/dashboard/configuracoes`.
- Avisos repetidos no console: `AlertDialogContent` sem `Description`.
- Botão de ações do cartão de sensor sem nome acessível.
- Páginas de admin têm dois elementos `main`.
- Somente leitura (teste expirado): os botões de cadastro continuam ativos e só falham no envio, com 402.
- O modal de onboarding reaparece em todas as páginas até clicar em "Concluir", mesmo com a etapa já completa.
- `master_admin` não tem opção de escolher empresa no menu.
- O formulário de mortalidade não tem envio de fotos, embora a API aceite.

## Testes automatizados do projeto

| Conjunto | Resultado |
|---|---|
| Suíte com mocks, como está no repositório | 34 passam, 5 falham (`production.spec.ts`) |
| `login`, `password-recovery`, `navigation`, `security` contra a API, como estão | 19 passam, 4 falham |
| Todos os specs, numa cópia fora do projeto com os testes corrigidos | só o logout falha, de forma repetível (bug do app, acima) |

Correções que os testes precisam:

- `production.spec.ts`: os mocks usam `batches?**`, mas o app chama `batches/?…` (barra final).
- `production.spec.ts`: `getByLabel('Estoque')` casa com dois campos; usar `'Estoque*'`.
- `helpers.ts:10`: `getByLabel('Senha')` casa também com "Mostrar senha"; usar `{ exact: true }`.
- `login.spec.ts`: `getByRole('alert')` casa também com o anunciador de rota do Next.

## Fluxos que funcionaram

Contratar e cancelar assinatura, gerar e aprovar plano de manejo por IA, gerar e baixar o PDF de produção, redefinir senha pelo link do e-mail, login, e o layout das 43 telas internas em 360px (sem estouro horizontal; só a largura foi verificada).

## Para a equipe da API

- No banco de desenvolvimento há **3 migrations pendentes** (`2026_12_19_100000`, `2026_12_19_100100`, `2026_12_20_100000`) e os **11 usuários estão `pending`**, por isso o login responde "User is inactive".
- `UsersByRoleSeeder` e `MasterAdminUserSeeder` criam usuários sem `status`, então nascem inativos.
- `BillingCatalogSeeder` não roda no `db:seed` padrão, e as empresas de seed ficam com teste expirado.
- O CNPJ da empresa de seed é inválido: salvar configurações é barrado na tela, e `PUT` da empresa pelo admin responde **500** em vez de 422.
- Jobs de auditoria falham na fila com `Data truncated for column 'auditable_id'`.
- Várias mensagens de erro vêm em inglês (cultivo, sensor, venda, compra).

## Visto uma vez, sem reproduzir

- O modal "Editar local de armazenamento" abriu vazio/`NaN` na primeira tentativa; nas duas repetições salvou normalmente.

## Terceira rodada (fecha lacunas anteriores)

| Fluxo | Resultado |
|---|---|
| PDFs de produção, comercial, estoque, financeiro e viveiros | os 5 geram e baixam |
| Upgrade de plano (Professional → Enterprise) e downgrade agendado | funcionam (contra o simulador) |
| Exportação de dados | conclui, chamada pelo BFF; a aba "Dados" é exibida só para `master` |
| Troca de empresa | funciona pelo BFF e pelo seletor quando a lista `companies` é injetada no teste; no app real segue bloqueada só pelo item 8 |
| Exportação de dados com `master` | gera e baixa o ZIP pela tela |
| Layout em 768px e 1024px | 42 telas sem estouro horizontal |

Para a API: se faltar o registro em `billing_customers`, a troca de plano altera o gateway e o banco e **depois** responde 404 `Route not found` (`ChangeSubscriptionUseCase.php:309`). Isso apareceu com um dado de teste montado à mão; vale conferir se pode acontecer em produção.

## Não testado

Depende de credenciais de sandbox ou de infraestrutura que não foi usada:

- Anthropic e Asaas reais, incluindo o webhook que ativa a assinatura (o webhook passa pelo Kafka compartilhado com o ambiente de desenvolvimento).
- Entrega real de e-mail (testado só com o driver `log`).
