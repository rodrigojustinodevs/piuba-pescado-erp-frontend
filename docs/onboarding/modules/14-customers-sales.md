# Vídeo 14: Clientes e vendas

| | |
|---|---|
| Duração estimada | 03:23 |
| Público-alvo | Equipe comercial, gerentes e administradores. |
| Pré-requisitos | Vídeos 08 e 13. Lote `TIL-01` com povoamento ativo e biometria recente. Categoria `Venda de pescado` (Receita). |
| Storyboard | [14-customers-sales.md](../assets/storyboard/14-customers-sales.md) |
| Legendas | [14-customers-sales.pt-BR.srt](../assets/subtitles/14-customers-sales.pt-BR.srt) |

## Objetivo de aprendizagem

Cadastrar um cliente, registrar a venda de peixe de um lote e acompanhar o valor a receber.

## Dados de demonstração

Cliente `Peixaria Mar do Sertão LTDA`, CNPJ `99.000.003/0001-92`, Atacado, Fortaleza/CE, limite R$ 100.000,00. Venda: lote `TIL-01`, `3400` kg a R$ 9,50 = R$ 32.300,00, status Confirmada, Boleto bancário, vencimento em 30 dias.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Comercial** > **Clientes** e clique em **Novo Cliente**.
2. Preencha **Tipo**, **Razão Social**, **CNPJ**, **Segmento**, contato, cidade e **Limite de Crédito (R$)**; clique em **Cadastrar cliente**.
3. Abra **Vendas** e clique em **Nova Venda**.
4. Escolha o cliente e a **Categoria financeira**; informe **Status**, **Forma de pagamento**, data da venda e **Vencimento**.
5. No item, escolha **Lote** e **Povoamento**; informe o peso e o preço por kg.
6. Confira o total e clique em **Cadastrar venda**.
7. Abra **Transações financeiras** e mostre a conta a receber.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/clients` | Cartela; corta para Clientes |
| 2 | `/company/clients` | Abrir **Comercial** > **Clientes** |
| 3 | Modal **Novo Cliente** | **Novo Cliente**; tipo, razão social, CNPJ, segmento, cidade, limite; **Cadastrar cliente** |
| 4 | Modal **Nova Venda** | **Vendas** > **Nova Venda**; cliente, **Categoria financeira**, **Status**, pagamento e datas |
| 5 | Modal **Nova Venda**, item | **Lote** `TIL-01`; **Povoamento**; peso `3400`; preço `9,50` |
| 6 | Modal **Nova Venda** | Conferir o total; **Cadastrar venda** |
| 7 | `/company/financial-transactions` | Abrir a lista e localizar o lançamento |
| 8 | `/company/sales` | Voltar a Vendas; abrir o menu da linha |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Chegou a hora de transformar a produção em receita. Registrando a venda no lote certo, você sabe quem comprou, de onde saiu o peixe e quanto tem a receber.

### Apresentação

**Cena 2** (00:15)

> Em Comercial, abra Clientes. A lista mostra o segmento, a cidade, o limite de crédito e o total já vendido para cada um.

### Demonstração

**Cena 3** (00:30)

> Clique em Novo Cliente. O tipo é Pessoa Jurídica. Informe a razão social e o CNPJ, escolha o segmento Atacado e complete o contato e a cidade. O limite de crédito é opcional, mas protege você: a venda que passar dele é bloqueada. Clique em Cadastrar cliente.

**Cena 4** (01:09)

> Em Vendas, clique em Nova Venda. Escolha a Peixaria Mar do Sertão. Na categoria financeira, selecione Venda de pescado: é isso que cria a conta a receber. O status é Confirmada, o pagamento é por boleto e o vencimento, em trinta dias.

**Cena 5** (01:44)

> No item, escolha o lote TIL-01 e o povoamento dele. Os dois são necessários. Informe o peso, três mil e quatrocentos quilos, e o preço, nove reais e cinquenta por quilo.

**Cena 6** (02:11)

> O total é de trinta e dois mil e trezentos reais. Deixe Colheita total desligada, porque ainda há peixe no viveiro. Clique em Cadastrar venda.

**Cena 7** (02:29)

> Veja o resultado no Financeiro: a conta a receber já está lá, pendente e com o mesmo valor. Quando o cliente pagar, registre o pagamento por aqui.

### Regras

**Cena 8** (02:48)

> O sistema compara o peso vendido com a biomassa estimada do lote, para evitar vender o que não existe. E, se a venda não se confirmar, use Cancelar venda. O peso volta para o lote e a conta a receber é cancelada.

### Encerramento

**Cena 9** (03:11)

> Cliente cadastrado, venda registrada e valor a receber no financeiro. No próximo vídeo, vamos tirar o peixe da água: a despesca.

## Regras de negócio

- Cada venda aceita um único item. Lote e povoamento são obrigatórios.
- O peso é comparado com a biomassa estimada do povoamento, com tolerância. Acima do limite, a venda é recusada.
- Se o cliente tem limite de crédito, a soma do que ele já deve com a nova venda não pode ultrapassá-lo.
- Com categoria financeira, a venda cria uma conta a receber pendente. Sem categoria, não cria.
- Ligar **Colheita total?** encerra o povoamento e, se não houver outro ativo, o lote.
- Cancelar a venda devolve a biomassa e cancela a conta a receber, desde que ela não esteja paga. Só venda cancelada pode ser excluída.

## Resultado esperado

Venda de R$ 32.300,00 na lista e conta a receber de mesmo valor no Financeiro.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Segmento**, **Limite** e **Venda Total** |
| 3 | Campos obrigatórios |
| 4 | **Categoria financeira** |
| 5 | Lote, povoamento e total do item |
| 6 | Total R$ 32.300,00 |
| 7 | Conta a receber pendente |
| 8 | **Cancelar venda** |
| 9 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não usar o botão Adicionar para um segundo item: a API recusa.
- Lote e Povoamento não têm asterisco e a tela não avisa antes de salvar, mas a API exige os dois.
- "Emitir nota fiscal?" só registra o número da nota. O sistema não emite documento fiscal. Deixe desligado.
- Marcar a conta como paga no Financeiro não muda a venda para Paga, e não há tela para registrar o recebimento da venda (limitação L4).

## Próximo vídeo

Despesca e produção
