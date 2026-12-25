# Vídeo 07: Arraçoamento

| | |
|---|---|
| Duração estimada | 02:30 |
| Público-alvo | Operadores de campo e gerentes. |
| Pré-requisitos | Vídeo 05. Lote ativo com biometria anterior. Ração com compra já recebida. |
| Storyboard | [07-feedings.md](../assets/storyboard/07-feedings.md) |
| Legendas | [07-feedings.pt-BR.srt](../assets/subtitles/07-feedings.pt-BR.srt) |

## Objetivo de aprendizagem

Registrar a ração fornecida, comparar com a recomendação e dar baixa no estoque.

## Dados de demonstração

Lote `TIL-02`, data e hora da gravação, `70` kg de Ração engorda, estoque `Ração Tilápia 32% PB 6 mm`, redução `70` kg. Recomendação da última biometria: 70,65 kg por dia.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Alimentações** e clique em **Nova Alimentação**.
2. Escolha o **Lote** e a **Data e hora da alimentação**.
3. Preencha **Quantidade fornecida** e compare com a ração recomendada, abaixo do campo.
4. Escolha o **Tipo de ração** e o **Estoque**.
5. Repita a quantidade em **Redução de estoque** e clique em **Criar alimentação**.
6. Confira a linha na lista e o indicador **Hoje**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/feedings` | Cartela; corta para a lista |
| 2 | `/company/feedings` | Abrir **Produção** > **Alimentações** |
| 3 | Modal **Nova alimentação** | Clicar em **Nova Alimentação**; escolher `TIL-02` e data |
| 4 | Modal **Nova alimentação** | Digitar `70` em **Quantidade fornecida** |
| 5 | Modal **Nova alimentação** | Escolher **Tipo de ração** e **Estoque** |
| 6 | Modal **Nova alimentação** | Digitar `70` em **Redução de estoque**; clicar em **Criar alimentação** |
| 7 | Lista | Mostrar a nova linha e o cartão **Hoje** |
| 8 | Cartela animada | Faixa de 20% em torno da recomendação |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> A ração costuma ser o maior custo da piscicultura. Dar de menos atrasa o crescimento. Dar demais desperdiça dinheiro e piora a água. Por isso, vale registrar cada fornecimento.

### Apresentação

**Cena 2** (00:15)

> Em Alimentações, os indicadores mostram quanto foi fornecido hoje e o total da lista. Cada linha traz a data, o lote, a ração, a quantidade e a baixa no estoque.

### Demonstração

**Cena 3** (00:33)

> Clique em Nova Alimentação. Escolha o lote TIL-02 e informe a data e a hora em que a ração foi dada.

**Cena 4** (00:51)

> Em Quantidade fornecida, digite setenta quilos. Logo abaixo, o sistema mostra a ração recomendada, calculada na última biometria. Estamos dentro do esperado.

**Cena 5** (01:07)

> Escolha o tipo, Ração engorda, e o produto que saiu do estoque: a ração de trinta e dois por cento de proteína.

**Cena 6** (01:25)

> Em Redução de estoque, repita os setenta quilos. É esse campo que dá baixa na ração. Depois, clique em Criar alimentação.

**Cena 7** (01:42)

> O registro entrou no histórico e o total de hoje foi atualizado. Para ver a alimentação de um lote específico, busque pelo nome dele.

### Regras

**Cena 8** (01:58)

> Se a quantidade ficar mais de vinte por cento acima ou abaixo da recomendada, o sistema abre um alerta. E ele não aceita baixar mais ração do que existe no estoque.

### Encerramento

**Cena 9** (02:15)

> Você registrou a ração, comparou com a recomendação e deu baixa no estoque. Mas de onde vem essa recomendação? Da biometria, que é o assunto do próximo vídeo.

## Regras de negócio

- Só lotes ativos recebem alimentação.
- A ração precisa ter estoque formado por uma compra recebida, e a baixa não pode ser maior que o saldo.
- Quantidade fornecida e redução de estoque são campos separados. Preencha os dois.
- Diferença acima de 20% da recomendação, para mais ou para menos, abre um alerta de alimentação.
- A recomendação usa a biomassa da última biometria: 3% ao dia para peixes de 150 a 400 g.

## Resultado esperado

Alimentação de 70 kg no `TIL-02` e 70 kg a menos no estoque de ração.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Hoje** e **Total Fornecido** |
| 3 | **Lote** e **Data e hora da alimentação** |
| 4 | Dica de ração recomendada |
| 5 | Campos |
| 6 | Campo e botão |
| 7 | Linha nova |
| 8 | Faixa verde e pontos fora dela |
| 9 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- O filtro por tipo de ração ainda não altera a lista. Não demonstrar.
- O texto "Saldo em estoque" mostra o número digitado no cadastro do insumo, que não acompanha compras nem baixas. Mantenha esse cadastro alinhado antes de gravar e não aproxime a câmera dele.

## Próximo vídeo

Biometria
