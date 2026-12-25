# Vídeo 08: Biometria

| | |
|---|---|
| Duração estimada | 02:24 |
| Público-alvo | Operadores e gerentes de produção. |
| Pré-requisitos | Vídeo 07. O lote precisa ter ao menos uma alimentação. |
| Storyboard | [08-biometry.md](../assets/storyboard/08-biometry.md) |
| Legendas | [08-biometry.pt-BR.srt](../assets/subtitles/08-biometry.pt-BR.srt) |

## Objetivo de aprendizagem

Registrar uma pesagem por amostra e interpretar o peso médio, a conversão alimentar e a ração recomendada.

## Dados de demonstração

Lote `TIL-02`, data da gravação, amostra de `30` peixes com `10200` g. Peso médio: 340 g. Pesagem anterior: 300 g, há 7 dias.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Produção** > **Biometrias** e clique em **Nova Biometria**.
2. Escolha o **Lote** e a **Data da biometria**.
3. Preencha **Peso médio** (`340`), **Peso da amostra** (`10200`) e **Quantidade na amostra** (`30`).
4. Clique em **Criar biometria** e leia o resumo na mensagem de sucesso.
5. Abra os detalhes do registro.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/biometries` | Cartela; corta para a lista |
| 2 | `/company/biometries` | Abrir **Produção** > **Biometrias** |
| 3 | Modal **Nova biometria** | Clicar em **Nova Biometria**; escolher `TIL-02` e data |
| 4 | Modal **Nova biometria** | Preencher **Peso médio**, **Peso da amostra**, **Quantidade na amostra** |
| 5 | Lista | Clicar em **Criar biometria** |
| 6 | Detalhes da biometria | Abrir os detalhes |
| 7 | Cartela animada | Biometria → ração recomendada, povoamento, alertas |
| 8 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Será que os peixes estão crescendo como deveriam? E a ração está virando peso? Quem responde é a biometria: você pesa uma amostra e o sistema calcula o resto.

### Apresentação

**Cena 2** (00:15)

> Em Biometrias, cada linha é uma pesagem. A sigla FCR, que em outras partes aparece como FCA, é a conversão alimentar: quantos quilos de ração foram usados para cada quilo que o lote ganhou. Quanto menor, melhor.

### Demonstração

**Cena 3** (00:36)

> Clique em Nova Biometria, escolha o lote TIL-02 e confira a data.

**Cena 4** (00:49)

> Pesamos trinta peixes juntos e a balança marcou dez mil e duzentos gramas. Dividindo, o peso médio é de trezentos e quarenta gramas. Preencha os três campos, sempre em gramas.

**Cena 5** (01:14)

> Clique em Criar biometria. A mensagem já traz os resultados: a conversão alimentar, a densidade e a ração recomendada.

**Cena 6** (01:30)

> Nos detalhes, veja com calma. Há uma semana, os peixes tinham trezentos gramas. Hoje têm trezentos e quarenta. E a recomendação passou para cerca de oitenta quilos de ração por dia.

### Regras

**Cena 7** (01:50)

> Essa pesagem atualiza o peso do lote e a recomendação que você vê na tela de alimentação. Se a conversão passar de dois, ou se houver peixe demais para o tanque, o sistema abre um alerta.

### Encerramento

**Cena 8** (02:10)

> Faça a biometria com regularidade e sempre com uma boa amostra. No próximo vídeo, vamos registrar as perdas e ver o que elas mudam no lote.

## Regras de negócio

- O lote precisa ter alimentação registrada antes da primeira biometria.
- Só uma biometria por lote e por data.
- O sistema calcula o peso médio pela amostra: peso da amostra ÷ quantidade. Confira se o valor digitado bate com a conta.
- Conversão alimentar = ração do período ÷ ganho de biomassa. Acima de 2,00, abre alerta.
- Ração recomendada = biomassa × percentual da faixa de peso: 10% até 10 g, 6% até 50 g, 4% até 150 g, 3% até 400 g, 2% até 800 g e 1,5% acima disso.
- A ração lançada no próprio dia da biometria não entra na conta da conversão (L8).
- Densidade acima de 50 kg/m³ abre alerta.

## Resultado esperado

Peso médio de 340 g, conversão de 1,34 e ração recomendada de cerca de 80 kg por dia.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Peso Médio** e **FCR Médio** |
| 3 | Campos |
| 4 | Campos + legenda "10.200 g ÷ 30 = 340 g" |
| 5 | Mensagem com o resumo dos cálculos |
| 6 | **FCA**, **Densidade** e ração recomendada por dia |
| 7 | Setas |
| 8 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- A tela usa FCR nos cartões e na tabela e FCA nos detalhes. São a mesma coisa. Diga "conversão alimentar" e explique uma vez.
- Confira os valores calculados num ensaio. Eles dependem dos lançamentos de ração dos dias anteriores.
- Não há gráfico de crescimento nesta tela. Ele está no **Relatório de Produção**.

## Próximo vídeo

Mortalidade
