# Vídeo 15: Despesca e produção

| | |
|---|---|
| Duração estimada | 03:30 |
| Público-alvo | Gerentes de produção e administradores. Operadores apenas consultam. |
| Pré-requisitos | Vídeo 14. `TIL-01` com 9.600 peixes vivos. A segunda venda do lote (4.760 kg) já registrada, antes da primeira despesca (limitação L5). |
| Storyboard | [15-harvest-production.md](../assets/storyboard/15-harvest-production.md) |
| Legendas | [15-harvest-production.pt-BR.srt](../assets/subtitles/15-harvest-production.pt-BR.srt) |

## Objetivo de aprendizagem

Registrar uma despesca parcial com classificação por tamanho e encerrar o ciclo com uma despesca total.

## Dados de demonstração

Despesca 1: `TIL-01`, Parcial, Concluída, destino Atacado, `4000` peixes, `850` g, custo R$ 1.200,00. Classes: P 1.000 × 700 g a R$ 8,50; M 2.000 × 850 g a R$ 9,50; G 1.000 × 1.000 g a R$ 10,20. Total: 3.400 kg e R$ 32.300,00. Despesca 2: Total, Concluída, `5600` peixes, `850` g, classe M, R$ 9,50 = 4.760 kg.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Despescas** e clique em **Nova Despesca**.
2. Escolha o **Lote**. O tanque e a **População inicial** são preenchidos sozinhos.
3. Informe **Data**, **Tipo** Parcial, **Status** Concluída, **Destino**, **Qtd. despescada** e **Peso médio (g)**.
4. Em **Classificação por tamanho**, use **Adicionar classe** e preencha P, M e G.
5. Informe cliente, **Responsável** e **Custo operacional (R$)**; confira o resumo e clique em **Registrar**.
6. Registre a segunda despesca com **Tipo** Total e mostre o lote Finalizado.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/disposals` | Cartela; corta para a lista |
| 2 | `/company/disposals` | Abrir **Produção** > **Despescas** |
| 3 | Modal **Nova Despesca** | **Nova Despesca**; **Lote** `TIL-01` |
| 4 | Modal **Nova Despesca** | **Data**, **Tipo** Parcial, **Status** Concluída, **Destino**; `4000`; `850` |
| 5 | Modal **Nova Despesca** | **Adicionar classe**; preencher P, M e G |
| 6 | Modal **Nova Despesca** | Cliente, **Responsável**, **Custo operacional (R$)**; **Registrar** |
| 7 | Modal **Nova Despesca** | Segunda despesca: **Tipo** Total, `5600` peixes; **Registrar** |
| 8 | `/company/batches` | Buscar `TIL-01` |
| 9 | Cartela animada | Venda → despesca total → lote finalizado |
| 10 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> A despesca é o resultado de meses de trabalho. Registrar quantos peixes saíram, com que tamanho e por quanto mostra se o ciclo valeu a pena.

### Apresentação

**Cena 2** (00:14)

> Em Despescas, os indicadores somam a biomassa retirada, a receita e o lucro depois dos custos da operação. Abaixo está o histórico.

### Demonstração

**Cena 3** (00:28)

> Clique em Nova Despesca e escolha o lote TIL-01. O tanque e a população inicial aparecem sozinhos.

**Cena 4** (00:42)

> O tipo é Parcial, porque só uma parte vai sair hoje. O status é Concluída e o destino, Atacado. Foram quatro mil peixes, com peso médio de oitocentos e cinquenta gramas.

**Cena 5** (01:09)

> Agora, a classificação por tamanho. São mil peixes pequenos, dois mil médios e mil grandes, cada classe com o seu peso e o seu preço por quilo. Confira se a soma das classes é igual ao total despescado.

**Cena 6** (01:45)

> Informe quem foi responsável e o custo da operação. O resumo calcula na hora: três mil e quatrocentos quilos e trinta e dois mil e trezentos reais de receita. Clique em Registrar.

**Cena 7** (02:11)

> Para encerrar o ciclo, registre a retirada do restante. O lote é o mesmo, mas o tipo agora é Total. São os cinco mil e seiscentos peixes que ficaram. Clique em Registrar.

**Cena 8** (02:38)

> Veja o lote: ele está Finalizado. O Viveiro 01 fica livre para receber um novo lote, e o histórico continua guardado.

### Regras

**Cena 9** (02:53)

> Atenção à ordem: registre todas as vendas do lote antes de concluir a despesca total. Depois que o ciclo é encerrado, o lote não aceita novas vendas. E lembre: a despesca calcula o resultado, mas quem cria a conta a receber é a venda.

### Encerramento

**Cena 10** (03:17)

> Você registrou a despesca, classificou o peixe e encerrou o ciclo. No próximo vídeo, vamos olhar os números de tudo isso nos relatórios.

## Regras de negócio

- A quantidade não pode passar do número de peixes vivos.
- Depois de uma despesca parcial, o sistema aceita vender menos do que ainda existe no lote, porque desconta o peixe despescado e também o peso já vendido (limitação L5).
- É preciso ter ao menos uma classe de tamanho. O peso total e a receita são calculados pelas classes.
- Despesca Total concluída encerra o povoamento e, se não houver outro ativo, finaliza o lote. O viveiro volta a aceitar um novo lote.
- Registre as vendas antes de concluir a despesca total. Com o povoamento encerrado, a tela de vendas não aceita mais aquele lote.
- A receita da despesca é um cálculo de resultado. Ela não cria venda nem conta a receber.

## Resultado esperado

Duas despescas no histórico, `TIL-01` Finalizado e `Viveiro 01` livre.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Biomassa Total**, **Receita**, **Lucro Líquido** |
| 3 | Tanque e **População inicial** preenchidos |
| 4 | **Tipo** e **Qtd. despescada** |
| 5 | **Classificação por tamanho** |
| 6 | **Receita bruta** e **Lucro líquido** |
| 7 | **Tipo** Total |
| 8 | Status Finalizado |
| 9 | Ordem das etapas |
| 10 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Em cada despesca parcial, Sobrevivência é a quantidade despescada dividida pela população inicial, e por isso parece baixa. Não destacar esse número. A sobrevivência do lote está no Relatório de Produção.
- A soma das classes precisa ser igual à quantidade despescada: a tela não confere.
- O cancelamento da despesca total não foi testado. Ensaie em um ambiente descartável.

## Próximo vídeo

Relatórios e indicadores
