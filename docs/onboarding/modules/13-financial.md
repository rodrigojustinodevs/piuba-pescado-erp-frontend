# Vídeo 13: Financeiro

| | |
|---|---|
| Duração estimada | 03:03 |
| Público-alvo | Administradores e responsáveis pelo financeiro. |
| Pré-requisitos | Vídeo 12. Plano Professional ou superior. Perfil Administrador para lançar; Gerente apenas consulta. |
| Storyboard | [13-financial.md](../assets/storyboard/13-financial.md) |
| Legendas | [13-financial.pt-BR.srt](../assets/subtitles/13-financial.pt-BR.srt) |

## Objetivo de aprendizagem

Organizar categorias, lançar uma despesa, marcar um pagamento e acompanhar o que há a pagar e a receber.

## Dados de demonstração

Categoria `Energia elétrica` (Despesa). Transação 1: `Conta de energia dos aeradores`, R$ 1.850,00, vencimento em 10 dias, Pendente. Transação 2: `Compra de ração Vale Verde`, categoria `Compra de ração`, R$ 8.200,00, Pago, PIX.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Financeiro** > **Categorias financeiras** e clique em **Nova Categoria**.
2. Escolha o **Tipo**, informe o **Nome** e clique em **Cadastrar categoria**.
3. Abra **Transações financeiras** e clique em **Nova Transação**.
4. Lance a conta de energia como Pendente e clique em **Cadastrar transação**.
5. Edite a transação: **Status** Pago, **Forma de Pagamento** e **Data de Pagamento**; clique em **Atualizar transação**.
6. Lance a compra de ração do vídeo 12.
7. Mostre as abas de status e os indicadores **A Receber** e **A Pagar**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/financial-transactions` | Cartela; corta para a lista |
| 2 | `/company/financial-categories` | Abrir **Financeiro** > **Categorias financeiras** |
| 3 | Modal **Nova Categoria** | **Nova Categoria**; **Tipo** Despesa; **Nome**; **Cadastrar categoria** |
| 4 | `/company/financial-transactions` | Abrir **Transações financeiras** |
| 5 | Modal **Nova Transação** | **Nova Transação**; tipo, status, categoria, valor, vencimento, descrição; **Cadastrar transação** |
| 6 | Modal **Editar transação** | **Editar**; **Status** Pago; **Forma de Pagamento**; **Data de Pagamento**; **Atualizar transação** |
| 7 | Modal **Nova Transação** | Lançar a compra de ração, R$ 8.200,00, Pago |
| 8 | Lista de transações | Mostrar as abas **Pendente** e **Pago** |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Produzir bem é metade do trabalho. A outra metade é saber se a conta fecha. No financeiro, você registra o que entra, o que sai e o que ainda está para vencer.

### Apresentação

**Cena 2** (00:16)

> Tudo começa pelas categorias. Elas separam receitas, despesas e investimentos, e é por elas que você vai entender para onde vai o dinheiro.

### Demonstração

**Cena 3** (00:31)

> Clique em Nova Categoria. O tipo é Despesa e o nome é Energia elétrica. Clique em Cadastrar categoria.

### Apresentação

**Cena 4** (00:49)

> Agora, Transações financeiras. No alto estão os valores a receber, a pagar e os atrasados. As abas separam os lançamentos por status.

### Demonstração

**Cena 5** (01:03)

> Clique em Nova Transação. O tipo é Despesa e o status é Pendente, porque a conta ainda vai vencer. Escolha a categoria Energia elétrica, informe mil oitocentos e cinquenta reais e a data de vencimento. Na descrição, escreva do que se trata. Clique em Cadastrar transação.

**Cena 6** (01:41)

> Quando pagar, abra o lançamento em Editar. Mude o status para Pago, informe a forma e a data de pagamento e clique em Atualizar transação.

**Cena 7** (02:04)

> Lembra da compra de ração? Lance também: despesa, categoria Compra de ração, oito mil e duzentos reais, já paga por PIX. Assim o custo entra no resultado da fazenda.

### Regras

**Cena 8** (02:31)

> Cada lançamento precisa de uma categoria do mesmo tipo: despesa com despesa, receita com receita. E as vendas ajudam você: quando uma venda tem categoria financeira, a conta a receber é criada sozinha.

### Encerramento

**Cena 9** (02:50)

> Você organizou as categorias, lançou despesas e registrou um pagamento. No próximo vídeo, vamos ver o outro lado: os clientes e as vendas.

## Regras de negócio

- Toda transação exige categoria, menos a do tipo Transferência. A categoria precisa ser do mesmo tipo do lançamento.
- A data de pagamento só vale para o status Pago e não pode ser futura. Sem data, o sistema usa o dia de hoje.
- O tipo não muda depois do cadastro.
- Lançamento criado por uma venda ou por um lote distribuído não aceita mudança de valor por aqui.
- Uma venda com categoria financeira cria sozinha a conta a receber.

## Resultado esperado

Conta de energia paga, compra de ração lançada e indicadores atualizados.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Colunas **Tipo** e **Total Movimentado** |
| 3 | Campos |
| 4 | **A Receber**, **A Pagar**, **Atrasadas** |
| 5 | **Categoria** e **Valor (R$)** |
| 6 | Campos de pagamento |
| 7 | Categoria `Compra de ração` |
| 8 | Abas de status |
| 9 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não há cadastro de contas bancárias nem conciliação. Não usar "conta" no sentido de banco.
- O status Atrasado não muda sozinho pelo vencimento. Não afirmar que o sistema marca atrasos.
- Os indicadores somam a página carregada. Para números do período, use o **Relatório Financeiro**.

## Próximo vídeo

Clientes e vendas
