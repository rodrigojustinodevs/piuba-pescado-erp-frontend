# Vídeo 16: Relatórios e indicadores

| | |
|---|---|
| Duração estimada | 03:36 |
| Público-alvo | Gerentes e administradores. O Relatório Financeiro exige Administrador. |
| Pré-requisitos | Vídeos 07 a 15 com dados carregados. Plano Starter ou superior para exportar; Professional ou superior para o financeiro. |
| Storyboard | [16-reports.md](../assets/storyboard/16-reports.md) |
| Legendas | [16-reports.pt-BR.srt](../assets/subtitles/16-reports.pt-BR.srt) |

## Objetivo de aprendizagem

Gerar um relatório com filtros, interpretar os principais indicadores e exportar em PDF.

## Dados de demonstração

Data de corte = dia da gravação. Período = últimos 160 dias. Lotes `TIL-01`, `TIL-02` e `BER-03`.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Relatórios** > **Relatório de Produção**.
2. Informe **Data de corte**, início e fim do período; clique em **Visualizar**.
3. Leia os indicadores, a tabela **Lotes** e as seções **Crescimento**, **Alimentação semanal**, **Mortalidade** e **Despescas**.
4. Gere o PDF e acompanhe o cartão de status.
5. Abra os relatórios Comercial, Financeiro, de Estoque e de Viveiros e mostre um uso de cada.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/dashboard/relatorios/producao` | Cartela; corta para o relatório |
| 2 | Menu **Relatórios** | Abrir o grupo |
| 3 | **Relatório de Produção** | Preencher **Data de corte** e período; **Visualizar** |
| 4 | Indicadores | Percorrer os cartões |
| 5 | Tabela **Lotes** | Ordenar pela coluna **FCA** |
| 6 | Seções do relatório | Rolar até **Crescimento** e **Mortalidade** |
| 7 | Rodapé do filtro | Gerar o PDF; aguardar **PDF pronto** |
| 8 | **Relatório Comercial** | **Visualizar**; mostrar **Vendas por cliente** |
| 9 | **Relatório Financeiro** | **Visualizar**; mostrar o fluxo de caixa |
| 10 | **Relatório de Estoque** e **Relatório de Viveiros** | **Visualizar** em cada um |
| 11 | Cartela | "O relatório é tão bom quanto o registro" |
| 12 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Todo registro que você fez até aqui tem um destino: ajudar a decidir melhor. Os relatórios juntam produção, vendas, dinheiro e estoque em números fáceis de comparar.

### Apresentação

**Cena 2** (00:14)

> São cinco relatórios: Produção, Comercial, Financeiro, Estoque e Viveiros. Todos funcionam do mesmo jeito: você escolhe os filtros, visualiza na tela e, se quiser, gera o PDF.

### Demonstração

**Cena 3** (00:31)

> Comece pelo de Produção. A data de corte diz até que dia considerar. O período define o intervalo de mortalidade, crescimento, alimentação e despescas. Clique em Visualizar.

**Cena 4** (00:53)

> Os indicadores resumem a fazenda. A sobrevivência mostra quantos peixes chegaram até aqui. O FCA, a conversão alimentar, mostra quanta ração foi usada por quilo de peixe. E o custo por quilo ajuda a definir o preço de venda.

**Cena 5** (01:17)

> Na tabela de lotes, clique no título de uma coluna para ordenar. Assim você compara o desempenho de cada lote e descobre qual merece atenção.

**Cena 6** (01:35)

> Em Crescimento, o gráfico compara o peso real com o esperado. Em Mortalidade, você vê as causas e a gravidade das perdas no período.

**Cena 7** (01:53)

> Precisa enviar para alguém? Gere o PDF com os mesmos filtros. O arquivo é preparado enquanto você continua trabalhando, e o aviso mostra quando está pronto.

**Cena 8** (02:13)

> No Comercial, veja o peso vendido, o preço médio por quilo e quais clientes mais compram.

**Cena 9** (02:28)

> No Financeiro, compare o que já foi pago e recebido com o que ainda está previsto, mês a mês.

**Cena 10** (02:44)

> No de Estoque, a cobertura em dias estima quanto tempo a ração dura no ritmo atual. E no de Viveiros, você descobre quais tanques estão ocupados, quais estão ociosos e a densidade de cada um.

### Regras

**Cena 11** (03:11)

> O relatório é tão bom quanto o registro. Alimentação, biometria e mortalidade lançadas em dia fazem os números refletirem o que acontece no viveiro.

### Encerramento

**Cena 12** (03:24)

> Agora você sabe filtrar, interpretar e exportar. No próximo vídeo, vamos ver como o sistema avisa quando algo sai do esperado.

## Regras de negócio

- A tabela de lotes é acumulada até a data de corte. O período recorta mortalidade, crescimento, alimentação e despescas.
- O PDF sai com os mesmos filtros da tela e é gerado em segundo plano. Dá para continuar usando o sistema.
- No Financeiro, Realizado é o que foi pago até a data de corte e Previsto é o que está em aberto.
- No de Viveiros, Ociosos são os tanques ativos sem lote ativo.

## Resultado esperado

Relatório de Produção na tela e PDF pronto para baixar.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Os cinco relatórios |
| 3 | Filtros e botão |
| 4 | **Sobrevivência**, **FCA**, **Biomassa**, **Custo por kg** |
| 5 | Cabeçalho da coluna |
| 6 | Gráfico real × esperado |
| 7 | Cartão de status |
| 8 | **Peso vendido** e **Preço médio/kg** |
| 9 | **Resultado realizado** e **Fluxo de caixa mensal** |
| 10 | **Cobertura (dias)** e **Ociosos** |
| 11 | Frase |
| 12 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Grave os trechos de FCA e de peixes vivos com a API que já tem as correções L6 e L7.
- No Relatório Comercial, Recebido depende de um registro que ainda não tem tela, e ficará zerado. Mostrar só Vendas, Peso vendido, Preço médio/kg e a tabela de clientes (limitação L4).
- No Relatório de Estoque, a situação "Abaixo do mínimo" depende de um mínimo que ainda não pode ser definido na tela. Mostrar Saldo, Consumo/dia e Cobertura (dias) (limitação L2).
- A curva esperada e o teto de ração só aparecem se a espécie tiver curva de crescimento e taxa máxima cadastradas. Prepare `Tilápia do Nilo` antes.

## Próximo vídeo

Alertas e monitoramento
