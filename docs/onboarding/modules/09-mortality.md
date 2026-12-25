# Vídeo 09: Mortalidade

| | |
|---|---|
| Duração estimada | 02:18 |
| Público-alvo | Operadores e gerentes de produção. |
| Pré-requisitos | Vídeo 08. Lote ativo. |
| Storyboard | [09-mortality.md](../assets/storyboard/09-mortality.md) |
| Legendas | [09-mortality.pt-BR.srt](../assets/subtitles/09-mortality.pt-BR.srt) |

## Objetivo de aprendizagem

Registrar perdas com causa e severidade e entender o efeito na população do lote.

## Dados de demonstração

Lote `TIL-02`, data da gravação, `25` peixes, causa Manejo, severidade Baixa, descrição `Perda após a pesagem da amostra`. Vivos: de 7.850 para 7.825.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Mortalidades** e clique em **Registrar Mortalidade**.
2. Escolha o **Lote** e veja quantos peixes estão vivos.
3. Preencha **Data da mortalidade**, **Quantidade**, **Causa**, **Severidade** e **Descrição**.
4. Se o perfil permitir, inclua **Fotos**.
5. Clique em **Criar mortalidade** e confira a linha e os indicadores.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/mortalities` | Cartela; corta para a lista |
| 2 | `/company/mortalities` | Abrir **Produção** > **Mortalidades** |
| 3 | Modal **Nova mortalidade** | Clicar em **Registrar Mortalidade**; escolher `TIL-02` |
| 4 | Modal **Nova mortalidade** | Preencher data e **Quantidade** |
| 5 | Modal **Nova mortalidade** | Escolher **Causa** e **Severidade**; preencher **Descrição** |
| 6 | Lista | Clicar em **Criar mortalidade**; mostrar a linha |
| 7 | Cartela animada | Mortalidade → população, biometria, despesca, alertas |
| 8 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Perdas acontecem. O problema é não perceber quando elas aumentam. Registrar cada ocorrência, com a causa, ajuda a agir cedo e mantém a contagem do lote correta.

### Apresentação

**Cena 2** (00:14)

> Em Mortalidades, os indicadores mostram quantos peixes foram perdidos, a taxa geral e a causa mais comum. A lista pode ser filtrada por causa e por severidade.

### Demonstração

**Cena 3** (00:31)

> Clique em Registrar Mortalidade e escolha o lote TIL-02. O sistema informa quantos peixes estão vivos: sete mil oitocentos e cinquenta.

**Cena 4** (00:47)

> Informe a data e a quantidade: vinte e cinco peixes. O sistema não aceita um número maior que o de peixes vivos.

**Cena 5** (01:03)

> Na causa, escolha Manejo, porque a perda aconteceu depois da pesagem. A severidade é baixa. Na descrição, conte em poucas palavras o que houve.

**Cena 6** (01:24)

> Clique em Criar mortalidade. O registro aparece na lista com o percentual que ele representa no lote.

### Regras

**Cena 7** (01:39)

> A partir de agora, o lote tem sete mil oitocentos e vinte e cinco peixes vivos. Esse número entra na próxima biometria e limita a despesca. Se as perdas passarem de cinco por cento do lote, ou se subirem de repente em um dia, o sistema abre um alerta.

### Encerramento

**Cena 8** (02:04)

> Registre as perdas no mesmo dia e com a causa certa. No próximo vídeo, vamos cuidar do ambiente do peixe: os sensores e a qualidade da água.

## Regras de negócio

- A quantidade não pode passar do número de peixes vivos.
- Alerta por mortalidade acumulada: atenção acima de 5% da quantidade inicial e crítico acima de 10%.
- Alerta por pico no dia: atenção a partir de 2% da população do dia e crítico a partir de 5%.
- Fotos só no cadastro, para Gerente ou superior: até 5, em JPG, PNG ou WebP, com até 5 MB cada.

## Resultado esperado

Registro de 25 peixes no histórico e população do `TIL-02` em 7.825.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Taxa Geral** e **Causa Predominante** |
| 3 | Peixes vivos no lote |
| 4 | Campo **Quantidade** |
| 5 | Campos |
| 6 | **% do Lote** |
| 7 | 7.850 → 7.825 |
| 8 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não existe campo de responsável nesta tela.
- Não usar foto de peixe real de cliente. Se mostrar o campo, use imagem própria da produção do vídeo.

## Próximo vídeo

Sensores e qualidade da água
