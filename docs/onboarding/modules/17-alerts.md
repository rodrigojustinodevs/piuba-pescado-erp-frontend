# Vídeo 17: Alertas e monitoramento

| | |
|---|---|
| Duração estimada | 02:43 |
| Público-alvo | Toda a equipe. Marcar como resolvido exige Gerente ou superior. |
| Pré-requisitos | Vídeo 10. Alerta crítico de oxigênio aberto no `Viveiro 02`. |
| Storyboard | [17-alerts.md](../assets/storyboard/17-alerts.md) |
| Legendas | [17-alerts.pt-BR.srt](../assets/subtitles/17-alerts.pt-BR.srt) |

## Objetivo de aprendizagem

Ler um alerta, entender por que ele abriu, agir e acompanhar o encerramento.

## Dados de demonstração

Alerta de oxigênio do `Viveiro 02`: 3,8 mg/L, limite de 5 mg/L. Nova medição: pH `7,4`, oxigênio `5,9`, temperatura `28,2`, amônia `0,05`, salinidade `0,5`, turbidez `20`.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Clique no sino do cabeçalho, ou abra **Produção** > **Alertas**.
2. Leia **Severidade**, **Categoria**, **Alerta**, **Ocorrências** e **Último disparo**.
3. Abra **Qualidade da água**, clique em **Nova medição** e registre os valores corrigidos.
4. Volte a **Alertas** e veja o alerta na aba **Resolvidos**.
5. Mostre **Marcar como resolvido** no menu de outro alerta, se houver.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/alerts` | Cartela; corta para a lista |
| 2 | Cabeçalho | Aproximar o sino; clicar |
| 3 | `/company/alerts` | Percorrer as colunas |
| 4 | Lista de alertas | Aproximar o alerta do `Viveiro 02` |
| 5 | `/company/water-qualities` | **Nova medição**; oxigênio `5,9` e demais valores; **Registrar medição** |
| 6 | `/company/alerts`, aba **Resolvidos** | Voltar aos alertas; clicar em **Resolvidos** |
| 7 | Lista de alertas | Abrir o menu de um alerta pendente |
| 8 | Cartela | Cinco situações, uma por vez |
| 9 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Ninguém consegue olhar todos os viveiros o tempo todo. Os alertas fazem parte desse trabalho por você: quando um registro sai do esperado, o sistema avisa.

### Apresentação

**Cena 2** (00:14)

> O número no sino mostra quantos alertas estão pendentes. Clique nele para abrir a lista.

**Cena 3** (00:25)

> Cada linha traz a severidade, que pode ser Atenção ou Crítico, a categoria, a mensagem e quantas vezes aquilo se repetiu.

### Demonstração

**Cena 4** (00:40)

> Este é o alerta que abrimos no vídeo sobre qualidade da água: o oxigênio do Viveiro 02 está em três vírgula oito, abaixo do limite de cinco. É crítico, então a ação precisa ser imediata.

**Cena 5** (01:00)

> A equipe ligou os aeradores e mediu de novo. Em Qualidade da água, clique em Nova medição, escolha o Viveiro 02 e informe os valores. O oxigênio subiu para cinco vírgula nove. Registre a medição.

**Cena 6** (01:33)

> De volta aos alertas, ele não está mais entre os pendentes. O sistema percebeu que o valor voltou ao normal e encerrou o alerta sozinho.

**Cena 7** (01:51)

> Quem tem perfil de gerente também pode marcar um alerta como resolvido. Mas isso só tira o aviso da lista. Se o problema continuar, o próximo registro abre o alerta de novo.

### Regras

**Cena 8** (02:10)

> O sistema avisa em cinco situações: água fora da faixa, mortalidade alta, conversão alimentar acima de dois, peixe demais no tanque e ração muito diferente da recomendada.

### Encerramento

**Cena 9** (02:27)

> Olhe o sino no começo e no fim do dia. Você já conhece todos os módulos. No vídeo final, vamos juntar tudo e acompanhar a fazenda de ponta a ponta.

## Regras de negócio

- Alertas automáticos: água fora da faixa, mortalidade, conversão alimentar acima de 2, densidade acima de 50 kg/m³ e ração mais de 20% diferente da recomendada.
- Se a condição se repete, o mesmo alerta soma ocorrências, sem criar outro.
- O alerta fecha sozinho quando um novo registro volta ao normal.
- Marcar como resolvido não corrige o problema. Se a condição continuar, o próximo registro abre o alerta de novo.
- Categoria desligada em Configurações não gera alerta.

## Resultado esperado

Alerta de oxigênio do `Viveiro 02` como Resolvido e contador do sino atualizado.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Contador do sino |
| 3 | **Severidade**, **Categoria**, **Ocorrências** |
| 4 | Mensagem do alerta |
| 5 | **Oxigênio dissolvido (mg/L)** |
| 6 | Situação Resolvido |
| 7 | **Marcar como resolvido** |
| 8 | Água, mortalidade, conversão, densidade, ração |
| 9 | Vídeo final |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Não demonstrar alerta de estoque baixo: pela tela não há como definir o mínimo que o dispara (limitação L2).
- O filtro por situação vale para a página carregada. Mantenha poucos alertas no ambiente.
- Não prometer envio por WhatsApp ou SMS.

## Próximo vídeo

Conhecendo o Piuba Pescados de ponta a ponta
