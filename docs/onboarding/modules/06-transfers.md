# Vídeo 06: Transferência

| | |
|---|---|
| Duração estimada | 02:40 |
| Público-alvo | Operadores e gerentes. |
| Pré-requisitos | Vídeo 05. `BER-03` no `Berçário 01`, com 19.500 peixes vivos. `Viveiro 03` ativo e sem lote. |
| Storyboard | [06-transfers.md](../assets/storyboard/06-transfers.md) |
| Legendas | [06-transfers.pt-BR.srt](../assets/subtitles/06-transfers.pt-BR.srt) |

## Objetivo de aprendizagem

Mover parte de um lote para outro tanque e entender o que acontece com a quantidade nos dois lados.

## Dados de demonstração

Lote `BER-03`, destino `Viveiro 03`, `10000` peixes, peso médio `20` g, motivo Crescimento, status Concluída, responsável `Lia Fontes`, observação `Passagem do berçário para engorda`. Biomassa movida: 200 kg.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Transferências** e clique em **Nova Transferência**.
2. Escolha o **Lote**. O **Tanque de Origem** é preenchido sozinho.
3. Escolha o **Tanque de Destino** e confira a **Data**.
4. Troque a **Quantidade** sugerida por `10000` e informe **Peso médio (g)**.
5. Preencha **Motivo**, **Status**, **Responsável** e **Observações**; clique em **Registrar**.
6. Confira a movimentação na lista e os dois lotes em **Lotes**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/transfers` | Cartela; corta para a lista |
| 2 | `/company/transfers` | Abrir **Produção** > **Transferências** |
| 3 | Modal **Nova Transferência** | Clicar em **Nova Transferência**; escolher `BER-03` |
| 4 | Modal **Nova Transferência** | Escolher `Viveiro 03` em **Tanque de Destino**; conferir **Data** |
| 5 | Modal **Nova Transferência** | Trocar **Quantidade** para `10000`; **Peso médio (g)** `20` |
| 6 | Modal **Nova Transferência** | Preencher **Motivo**, **Status**, **Responsável** e **Observações** |
| 7 | Lista de transferências | Clicar em **Registrar**; mostrar a linha |
| 8 | `/company/batches` | Buscar `BER-03` |
| 9 | Lista de lotes | Permanecer na tela |
| 10 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Peixe cresce, e o tanque fica pequeno. Transferir na hora certa reduz a lotação e ajuda o lote a se desenvolver. Registrar a transferência mantém a história do lote completa.

### Apresentação

**Cena 2** (00:15)

> Em Transferências, a lista mostra de onde o lote saiu, para onde foi, quantos peixes e quantos quilos foram movidos.

### Demonstração

**Cena 3** (00:29)

> Clique em Nova Transferência e escolha o lote BER-03, que está no berçário. O tanque de origem aparece sozinho.

**Cena 4** (00:45)

> No destino, escolha o Viveiro 03. A lista traz somente tanques sem lote ativo.

**Cena 5** (00:57)

> O campo Quantidade vem com o total do lote. Como vamos mover só uma parte, troque para dez mil. O peso médio é de vinte gramas, o que dá duzentos quilos de peixe.

**Cena 6** (01:20)

> Escolha o motivo Crescimento. Em Status, Concluída quer dizer que os peixes já mudaram de tanque. Informe quem foi responsável e escreva uma observação, que é obrigatória.

**Cena 7** (01:44)

> Clique em Registrar. A movimentação já está no histórico.

**Cena 8** (01:54)

> Agora veja a lista de lotes. O BER-03 aparece duas vezes: uma parte continua no berçário e a outra está no Viveiro 03.

### Regras

**Cena 9** (02:11)

> Se a mudança ainda vai acontecer, use o status Agendada. Ela não mexe nos peixes. Depois de concluída, a transferência não permite mais trocar o lote, os tanques nem a quantidade.

### Encerramento

**Cena 10** (02:27)

> Você moveu parte de um lote e conferiu o resultado nos dois tanques. No próximo vídeo, a tarefa mais frequente da fazenda: a alimentação.

## Regras de negócio

- O destino precisa estar sem lote ativo e ser diferente da origem.
- Só o status Concluída move os peixes. Agendada apenas registra a intenção.
- Na transferência parcial, o lote de origem fica com o que sobrou e o sistema cria no destino outro lote com o mesmo nome.
- O lote criado no destino nasce sem povoamento. Registre um para poder vendê-lo depois.
- Transferência concluída trava lote, tanques e quantidade.

## Resultado esperado

`BER-03` com 9.500 peixes vivos no `Berçário 01` e 10.000 no `Viveiro 03`.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Cartões e coluna **Movimentação** |
| 3 | **Tanque de Origem** preenchido |
| 4 | Campo de destino |
| 5 | Campo **Quantidade** |
| 6 | **Status** Concluída |
| 7 | Botão e nova linha |
| 8 | As duas linhas do lote |
| 9 | Coluna de quantidade |
| 10 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Gravar só transferência parcial. Ao mover o lote inteiro, a tela mostra um aviso de problema conhecido.
- O campo Quantidade vem preenchido com o total do lote. Mostre a troca com calma.

## Próximo vídeo

Arraçoamento
