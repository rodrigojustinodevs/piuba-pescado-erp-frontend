# Vídeo 04: Lotes

| | |
|---|---|
| Duração estimada | 02:51 |
| Público-alvo | Operadores, gerentes e administradores. |
| Pré-requisitos | Vídeo 03. `Viveiro 05` ativo e sem lote. |
| Storyboard | [04-batches.md](../assets/storyboard/04-batches.md) |
| Legendas | [04-batches.pt-BR.srt](../assets/subtitles/04-batches.pt-BR.srt) |

## Objetivo de aprendizagem

Criar um lote, consultar seus dados e entender o que muda quando ele é encerrado.

## Dados de demonstração

Lote `TIL-04`, `Viveiro 05`, espécie `Tilápia do Nilo`, `8000` peixes, data de entrada = dia da gravação, cultivo Engorda, descrição `Lote de engorda do Setor Sul`.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Lotes** e clique em **Novo Lote**.
2. Na aba **Simples**, preencha **Nome do lote**, **Viveiro**, **Espécie**, **Quantidade inicial**, **Data de entrada**, **Tipo de cultivo** e **Descrição**.
3. Clique em **Criar lote**.
4. Busque `TIL-04` e abra **Ver detalhes**.
5. Mostre a aba **Distribuído**, sem salvar.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/batches` | Cartela; corta para a lista |
| 2 | `/company/batches` | Abrir **Produção** > **Lotes** |
| 3 | Modal **Novo lote**, aba **Simples** | Clicar em **Novo Lote**; preencher **Nome do lote** e **Viveiro** |
| 4 | Modal **Novo lote** | Preencher **Espécie**, **Quantidade inicial**, **Data de entrada**, **Tipo de cultivo** |
| 5 | Modal **Novo lote** | Preencher **Descrição**; clicar em **Criar lote** |
| 6 | Detalhes do lote | Buscar `TIL-04`; **Ver detalhes** |
| 7 | Modal **Novo lote**, aba **Distribuído** | Abrir a aba, mostrar os campos e cancelar |
| 8 | Lista de lotes | Voltar à lista |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> O lote é o grupo de peixes que você acompanha do começo ao fim. É ele que liga a ração, as pesagens, as perdas e a venda. Sem o lote, os números ficam soltos.

### Apresentação

**Cena 2** (00:17)

> Em Produção, clique em Lotes. A tela mostra o total de lotes, os ativos, os animais e as espécies. Na lista, cada linha traz a espécie, o cultivo, a quantidade inicial e o status.

### Demonstração

**Cena 3** (00:37)

> Clique em Novo Lote e fique na aba Simples. O nome vai ser TIL-04. Em Viveiro, escolha o Viveiro 05. Repare que só aparecem os que estão sem lote.

**Cena 4** (00:58)

> Escreva a espécie, Tilápia do Nilo, e a quantidade inicial: oito mil peixes. A data de entrada já vem com o dia de hoje. No tipo de cultivo, escolha Engorda.

**Cena 5** (01:23)

> Complete a descrição, que é obrigatória, e clique em Criar lote.

**Cena 6** (01:35)

> O lote já aparece como Ativo. Em Ver detalhes, você confere todas as informações e encontra o atalho para o plano de manejo.

**Cena 7** (01:52)

> Comprou alevinos para vários viveiros de uma vez? Use a aba Distribuído. Você informa o fornecedor, o custo total e quanto vai para cada viveiro. O sistema cria um lote por viveiro, divide o custo e já deixa a conta a pagar no financeiro.

### Regras

**Cena 8** (02:17)

> A quantidade inicial é a base das contas do lote. Dela saem as mortes, as transferências e as despescas. Por isso, confira o número antes de salvar. O lote é encerrado quando você registra a despesca total.

### Encerramento

**Cena 9** (02:36)

> Você criou o lote e viu como distribuir uma compra em vários viveiros. Falta registrar a entrada dos peixes na água. É o povoamento, no próximo vídeo.

## Regras de negócio

- Só aparecem viveiros sem lote ativo.
- A descrição é obrigatória, embora o campo não tenha asterisco.
- Espécie é texto livre no cadastro do lote. Escreva sempre do mesmo jeito.
- No modo Distribuído, o sistema cria um lote com povoamento por viveiro, divide o custo pela quantidade de peixes e lança uma conta a pagar pendente na categoria "Compra de alevinos".
- O lote fica Finalizado quando uma despesca total é concluída, ou numa venda com **Colheita total?** ligada, desde que não reste outro povoamento ativo.
- Só o Administrador da empresa exclui lotes.

## Resultado esperado

`TIL-04` na lista como Ativo, com 8.000 peixes, ocupando o `Viveiro 05`.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Cartões **Total de Lotes** e **Ativos** |
| 3 | Aba e campos |
| 4 | Campos |
| 5 | Botão **Criar lote** |
| 6 | Dados do lote |
| 7 | **Fornecedor**, **Custo total (R$)**, **Distribuição por viveiro** |
| 8 | Coluna **Status** |
| 9 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não há botão "Finalizar lote" na tela nem linha do tempo do lote. O histórico está nas telas de cada operação e no Relatório de Produção.
- No filtro de status, usar só "Ativo". Inativo, Despescado e Perdido não correspondem aos status reais.

## Próximo vídeo

Povoamento
