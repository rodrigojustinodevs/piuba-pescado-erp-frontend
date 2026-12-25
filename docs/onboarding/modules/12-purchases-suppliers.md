# Vídeo 12: Compras e fornecedores

| | |
|---|---|
| Duração estimada | 03:55 |
| Público-alvo | Responsáveis por compras, gerentes e administradores. |
| Pré-requisitos | Vídeo 11. Insumo `Ração Tilápia 32% PB 6 mm` cadastrado. Perfil Gerente ou superior. |
| Storyboard | [12-purchases-suppliers.md](../assets/storyboard/12-purchases-suppliers.md) |
| Legendas | [12-purchases-suppliers.pt-BR.srt](../assets/subtitles/12-purchases-suppliers.pt-BR.srt) |

## Objetivo de aprendizagem

Cadastrar um fornecedor, registrar uma compra, receber em duas entregas e lançar pagamentos.

## Dados de demonstração

Fornecedor `Rações Vale Verde LTDA`, CNPJ `99.000.002/0001-48`, contato `Davi Nunes`, telefone `(88) 90000-0002`, e-mail `vendas@valeverde.example.com`, categoria Ração, pagamento `30 dias`. Compra: `2000` kg a R$ 3,95 = R$ 7.900,00, mais frete de R$ 300,00 = R$ 8.200,00. Entregas de `1200` e `800` kg. Dois pagamentos de R$ 4.100,00 por PIX.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Fornecedores**, clique em **Novo Fornecedor**, preencha os dados e salve.
2. Abra **Compras** e clique em **Nova Compra**.
3. Escolha o **Fornecedor**, informe **Responsável**, **Data do pedido**, **Forma de pagamento** e **Status** Aprovado.
4. Em **Itens do pedido**, escolha a ração, a quantidade e o preço. Informe o **Frete** e confira o **Resumo**.
5. Salve e use **Receber compra**. Informe `1200` em **Recebendo agora** e clique em **Confirmar recebimento**.
6. Repita o recebimento com **Receber pendente** para os 800 kg restantes.
7. Use **Registrar pagamento** duas vezes e veja o **Histórico de pagamentos**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/suppliers` | Cartela; corta para Fornecedores |
| 2 | `/company/suppliers` | Abrir **Insumos & Estoque** > **Fornecedores** |
| 3 | Modal de fornecedor | **Novo Fornecedor**; preencher **Razão social**, **CPF/CNPJ**, contato, **Telefone**, **E-mail**; salvar |
| 4 | Modal **Nova Compra** | **Compras** > **Nova Compra**; **Fornecedor**, **Responsável**, datas, **Status** |
| 5 | Modal **Nova Compra** | **Itens do pedido**: ração, `2000`, `3,95`; **Frete** `300`; salvar |
| 6 | Recebimento | Menu da linha > **Receber compra**; `1200`; **Confirmar recebimento** |
| 7 | Recebimento | **Receber compra**; **Receber pendente**; **Confirmar recebimento** |
| 8 | Pagamento | **Registrar pagamento**; data, R$ 4.100,00, PIX, referência; confirmar |
| 9 | Pagamento | Registrar a segunda parcela; mostrar o histórico |
| 10 | Lista de compras | Mostrar a linha concluída |
| 11 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Uma boa compra tem começo, meio e fim: o pedido, a entrega e o pagamento. Quando você registra cada etapa, sabe o que ainda falta chegar e o que ainda falta pagar.

### Apresentação

**Cena 2** (00:16)

> Comece pelos fornecedores. A lista mostra o contato, a categoria, a avaliação e quanto você já comprou de cada um.

### Demonstração

**Cena 3** (00:30)

> Clique em Novo Fornecedor. São obrigatórios a razão social, o CPF ou CNPJ, o nome do contato, o telefone e o e-mail. Aproveite para informar a categoria e a forma de pagamento combinada. Depois, salve.

**Cena 4** (01:03)

> Em Compras, clique em Nova Compra. Escolha o fornecedor, informe a pessoa responsável, a data do pedido e a previsão de entrega. Como o pedido já foi autorizado, o status é Aprovado.

**Cena 5** (01:31)

> Nos itens, escolha a ração, com dois mil quilos a três reais e noventa e cinco o quilo. O frete é de trezentos reais. O resumo calcula o total: oito mil e duzentos reais. Salve a compra.

**Cena 6** (02:01)

> O caminhão chegou com parte do pedido. No menu da compra, clique em Receber compra. Em Recebendo agora, digite mil e duzentos quilos e confirme. A compra fica como parcialmente recebida.

**Cena 7** (02:26)

> Quando chegar o restante, abra de novo e clique em Receber pendente. O sistema preenche os oitocentos quilos que faltavam. Confirme, e a compra está recebida.

**Cena 8** (02:46)

> Agora, o pagamento. Clique em Registrar pagamento, informe a data, o valor de quatro mil e cem reais e o método, PIX. O saldo pendente cai pela metade.

**Cena 9** (03:11)

> Registre a segunda parcela do mesmo jeito. O histórico guarda cada pagamento, com a data e a referência.

### Regras

**Cena 10** (03:28)

> Cada entrega recebida entra no estoque da ração. Mas atenção: o pagamento feito aqui controla a compra. Para que a despesa apareça no resultado da fazenda, lance também em Transações financeiras.

### Encerramento

**Cena 11** (03:45)

> Do pedido ao pagamento, tudo registrado. No próximo vídeo, vamos lançar essa despesa e conhecer o financeiro.

## Regras de negócio

- Só compra Aprovada ou em recebimento parcial pode ser recebida.
- Não é possível receber mais do que o pendente nem pagar mais do que o saldo.
- Cada recebimento soma no estoque do insumo e atualiza o preço unitário.
- Compra recebida não muda mais de itens nem de status, e não pode ser excluída.
- Compra e pagamento não criam lançamento no Financeiro. A despesa precisa ser lançada em Transações financeiras.

## Resultado esperado

Compra Recebida e Paga, com 2.000 kg somados ao estoque da ração.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Lista, **Avaliação** e **Total Comprado** |
| 3 | Campos obrigatórios |
| 4 | **Fornecedor** e **Status** |
| 5 | **Resumo** |
| 6 | **Recebendo agora** e **Pendente** |
| 7 | Progresso |
| 8 | **Saldo pendente** e progresso |
| 9 | **Histórico de pagamentos** |
| 10 | **Status** e **Pagamento** |
| 11 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não dizer que o pagamento da compra aparece no Financeiro (limitação L3).
- Os nomes de status variam entre telas: "Aprovado" na compra e "Aprovada" em outros pontos. Leia o que estiver na tela.
- Não usar o campo Desconto do item: o cadastro de compra da API não o recebe.

## Próximo vídeo

Financeiro
