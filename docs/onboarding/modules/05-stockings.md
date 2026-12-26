# Vídeo 05: Povoamento

| | |
|---|---|
| Duração estimada | 02:21 |
| Público-alvo | Operadores, gerentes e administradores. |
| Pré-requisitos | Vídeo 04. Lote `TIL-04` ativo. |
| Storyboard | [05-stockings.md](../assets/storyboard/05-stockings.md) |
| Legendas | [05-stockings.pt-BR.srt](../assets/subtitles/05-stockings.pt-BR.srt) |

## Objetivo de aprendizagem

Registrar a entrada dos peixes no lote, com data, quantidade e peso médio inicial.

## Dados de demonstração

Lote `TIL-04`, data = dia da gravação, `8000` peixes, peso médio de 30 g. Biomassa inicial: 8.000 × 30 g = 240 kg.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Povoamentos** e clique em **Novo Povoamento**.
2. Escolha o **Lote** `TIL-04`.
3. Preencha **Data do Povoamento**, **Quantidade** e **Peso médio (g)**.
4. Clique em **Criar povoamento**.
5. Localize o registro na lista e abra os detalhes.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/stockings` | Cartela; corta para a lista |
| 2 | `/company/stockings` | Abrir **Produção** > **Povoamentos** |
| 3 | Modal **Novo povoamento** | Clicar em **Novo Povoamento**; escolher **Lote** |
| 4 | Modal **Novo povoamento** | Preencher **Data do Povoamento** e **Quantidade** |
| 5 | Modal **Novo povoamento** | Digitar `30` em **Peso médio (g)** |
| 6 | Lista de povoamentos | Clicar em **Criar povoamento**; mostrar a nova linha |
| 7 | Detalhes do povoamento | Abrir os detalhes |
| 8 | Cartela animada | Povoamento → alimentação, biometria, mortalidade |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Povoar é colocar os peixes na água. Registrar esse momento direito é o que permite saber, mais tarde, quanto eles cresceram e quanta ração foi necessária para isso.

### Apresentação

**Cena 2** (00:15)

> Em Produção, abra Povoamentos. Cada linha é uma entrada de peixes, com a data, a quantidade, o peso médio e o lote.

### Demonstração

**Cena 3** (00:29)

> Clique em Novo Povoamento e escolha o lote TIL-04. Você não precisa informar o viveiro: o sistema já sabe que esse lote está no Viveiro 05.

**Cena 4** (00:47)

> Informe a data e a quantidade: oito mil peixes, a mesma do cadastro do lote.

**Cena 5** (01:02)

> Agora, o peso médio de cada peixe na entrada: trinta gramas. Com oito mil peixes, isso dá duzentos e quarenta quilos de biomassa inicial. Biomassa é o peso de todos os peixes do lote juntos.

**Cena 6** (01:23)

> Clique em Criar povoamento. O registro entra na lista e fica ligado ao lote.

**Cena 7** (01:36)

> Nos detalhes, confira a quantidade, o peso médio e a data. Se algo saiu errado, peça a correção a quem tem perfil de gerente.

### Regras

**Cena 8** (01:52)

> Daqui para frente, o povoamento acompanha a vida do lote. Quando você registra uma perda ou uma despesca, a quantidade diminui. Quando faz uma biometria, o peso médio é atualizado.

### Encerramento

**Cena 9** (02:09)

> Os peixes estão na água e registrados. No próximo vídeo, vamos ver como mover parte de um lote para outro tanque.

## Regras de negócio

- O viveiro não é pedido: vem do lote.
- Lote finalizado não aceita povoamento.
- O peso inicial é o ponto de partida do cálculo de conversão alimentar na primeira biometria.
- Depois disso, o povoamento acompanha o lote: mortes e despescas reduzem a quantidade atual, e cada biometria atualiza o peso médio.
- A venda exige um povoamento. Lote sem povoamento não pode ser vendido.

## Resultado esperado

Povoamento de 8.000 peixes e 240 kg vinculado ao `TIL-04`.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Lista e botão **Novo Povoamento** |
| 3 | Campo **Lote** |
| 4 | Campos |
| 5 | Campo + legenda "8.000 peixes × 30 g = 240 kg" |
| 6 | Botão e aviso de sucesso |
| 7 | Quantidade, peso médio e data |
| 8 | Setas entre os módulos |
| 9 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- O peso médio é digitado em gramas. Grave numa versão que já tenha o campo "Peso médio (g)" (correção B1).

## Próximo vídeo

Transferência
