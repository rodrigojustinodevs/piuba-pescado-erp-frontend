# Vídeo 10: Sensores e qualidade da água

| | |
|---|---|
| Duração estimada | 03:40 |
| Público-alvo | Operadores de campo e gerentes. O cadastro de sensores e leituras exige Gerente ou superior. |
| Pré-requisitos | Vídeo 03. `Viveiro 02` ativo. |
| Storyboard | [10-sensors-water-quality.md](../assets/storyboard/10-sensors-water-quality.md) |
| Legendas | [10-sensors-water-quality.pt-BR.srt](../assets/subtitles/10-sensors-water-quality.pt-BR.srt) |

## Objetivo de aprendizagem

Cadastrar um sensor, registrar uma leitura e uma medição de água, e reconhecer valores fora da faixa.

## Dados de demonstração

Sensor `Oxigênio Viveiro 02`, tipo Oxigênio Dissolvido, série `OXI-0002`, unidade `mg/L`, bateria `92`, última leitura `5,8`, status Online. Leitura: `5,6` mg/L. Medição: pH `7,4`, oxigênio `3,8`, temperatura `28,5`, amônia `0,05`, salinidade `0,5`, turbidez `22`.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Viveiros** > **Sensores**, clique em **Novo Sensor**, preencha e clique em **Cadastrar**.
2. Abra **Monitoramento**, clique em **Nova leitura**, escolha o **Sensor**, preencha **Valor medido**, **Unidade** e **Data e hora da medição** e clique em **Cadastrar**.
3. Abra **Qualidade da água** e clique em **Nova medição**.
4. Escolha o viveiro e preencha os seis parâmetros. Mostre o aviso no campo de oxigênio.
5. Clique em **Registrar medição** e veja a aba **Por Viveiro**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/sensors` | Cartela; corta para Sensores |
| 2 | `/company/sensors` | Abrir **Viveiros** > **Sensores** |
| 3 | Modal **Novo Sensor** | Clicar em **Novo Sensor**; escolher **Tanque** e **Tipo**; **Número de série** |
| 4 | Modal **Novo Sensor** | Preencher **Unidade**, **Nome**, **Bateria (%)**, **Última leitura**, data e status; **Cadastrar** |
| 5 | `/company/sensor-readings` | **Monitoramento** > **Nova leitura**; preencher e **Cadastrar** |
| 6 | `/company/water-qualities` | Abrir **Qualidade da água**; **Nova medição**; viveiro e data |
| 7 | Modal de medição | Preencher **pH** e **Oxigênio dissolvido (mg/L)** `3,8` |
| 8 | Modal de medição | Preencher **Temperatura (°C)**, **Amônia (mg/L)**, **Salinidade (ppt)**, **Turbidez (NTU)**; **Registrar medição** |
| 9 | Qualidade da água, aba **Por Viveiro** | Clicar em **Por Viveiro**; aproximar o Viveiro 02 |
| 10 | Cartela de faixas | Quatro faixas, uma por vez |
| 11 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> O peixe sente a água antes de você perceber. Uma queda de oxigênio pode custar o lote inteiro em poucas horas. Por isso, medir e registrar a água é tão importante quanto alimentar.

### Apresentação

**Cena 2** (00:17)

> Em Viveiros, abra Sensores. A tela mostra quais estão online, quais estão offline e quais precisam de bateria.

### Demonstração

**Cena 3** (00:29)

> Clique em Novo Sensor. Escolha o tanque, Viveiro 02, e o tipo. Há quatro: temperatura, pH, oxigênio dissolvido e amônia. O nosso é de oxigênio. Informe o número de série.

**Cena 4** (00:54)

> Complete a unidade, a data de instalação, o nome, a bateria e a última leitura. Clique em Cadastrar.

**Cena 5** (01:15)

> Em Monitoramento fica o histórico de leituras dos sensores. Para lançar uma leitura à mão, clique em Nova leitura, escolha o sensor, informe o valor, a unidade e o horário, e clique em Cadastrar.

**Cena 6** (01:41)

> Já em Qualidade da água, você registra a análise completa do viveiro. Clique em Nova medição, escolha o Viveiro 02 e confira a data e a hora.

**Cena 7** (02:01)

> O pH está em sete vírgula quatro, dentro da faixa. No oxigênio, o valor medido foi três vírgula oito. Veja o aviso: está crítico, porque o mínimo é cinco.

**Cena 8** (02:22)

> Complete a temperatura, a amônia, a salinidade e a turbidez, e clique em Registrar medição. O sistema aceita o valor, mas abre um alerta na hora.

**Cena 9** (02:47)

> No alto da tela, o índice de qualidade resume a situação das medições. Na aba Por Viveiro, você vê rapidamente onde está o problema.

### Regras

**Cena 10** (03:04)

> Guarde estas faixas: pH entre seis e meio e oito e meio. Oxigênio a partir de cinco miligramas por litro. Temperatura entre vinte e trinta e dois graus. E amônia até zero vírgula um.

### Encerramento

**Cena 11** (03:23)

> Depois de corrigir o problema no viveiro, faça uma nova medição. Se o oxigênio voltar ao normal, o alerta é encerrado sozinho. No próximo vídeo, vamos organizar os insumos e o estoque.

## Regras de negócio

- Faixas do sistema: pH de 6,5 a 8,5; oxigênio a partir de 5 mg/L; temperatura de 20 a 32 °C; amônia até 0,1 mg/L.
- Oxigênio e amônia fora da faixa são críticos. pH e temperatura fora da faixa são atenção.
- A medição fora da faixa é aceita e abre um alerta. O alerta fecha sozinho quando uma medição mais recente volta à faixa.
- Quem gera o alerta de água é a medição em Qualidade da água. A leitura em Monitoramento fica no histórico do sensor.
- O tanque do sensor não pode ser trocado depois do cadastro.

## Resultado esperado

Sensor online na lista, leitura no Monitoramento e um alerta crítico de oxigênio no `Viveiro 02`.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | **Online**, **Offline**, **Bateria Baixa** |
| 3 | Campos |
| 4 | Botão **Cadastrar** |
| 5 | **Valor medido** |
| 6 | Botão **Nova medição** |
| 7 | Aviso abaixo do campo |
| 8 | Botão **Registrar medição** |
| 9 | **Índice de Qualidade** e cartão do viveiro |
| 10 | pH, oxigênio, temperatura, amônia |
| 11 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não mostrar a coluna **Tendência** em Qualidade da água: as setas são sorteadas, não calculadas. Enquadre a aba Por Viveiro ou os detalhes da medição.
- Usar o modal **Novo Sensor**, não a página de cadastro separada.
- Não afirmar que todo sensor envia dados sozinho. A coluna Origem distingue Manual e Automática, e a automática depende de equipamento integrado.

## Próximo vídeo

Estoque e insumos
