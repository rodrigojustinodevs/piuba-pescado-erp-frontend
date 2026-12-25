# Vídeos de onboarding: Piuba Pescados ERP

Roteiros, storyboards, legendas e dados para gravar 17 vídeos de módulo e um vídeo final.

**Situação em 21/12/2026:** documentação pronta. Capturas, narração em áudio e edição ainda não foram feitas. A análise foi feita lendo o código do frontend (branch `fix/ci-e2e-somente-leitura`) e da API (commit `d3bcda0`). Em 22/12/2026, o vídeo final foi ensaiado em banco descartável. Os roteiros dos módulos ainda precisam de ensaio.

**Antes de gravar, leia:** as limitações L1 a L8 em [feature-matrix.md](feature-matrix.md#correção-e-limitações). Os vídeos 04, 05 e final precisam de uma versão com a correção B1 (peso do povoamento em gramas), feita no frontend em 21/12/2026 e conferida no navegador em 22/12/2026. O vídeo 16 e as cenas 19 e 20 do vídeo final precisam da API com as correções L6 e L7, feitas em 22/12/2026 e ainda sem publicar.

## Entregáveis

| # | Entregável | Onde está |
|---|---|---|
| 1 | Inventário dos módulos | [feature-matrix.md](feature-matrix.md#inventário-dos-módulos) |
| 2 | Matriz de funcionalidades e status | [feature-matrix.md](feature-matrix.md#matriz-de-funcionalidades) |
| 3 | Relação dos vídeos | [Vídeos](#vídeos), abaixo |
| 4 | Roteiro completo de cada vídeo | [modules/](modules/) |
| 5 | Storyboard com sequência de telas | [assets/storyboard/](assets/storyboard/) |
| 6 | Script de narração | Seção "Roteiro de narração" de cada vídeo |
| 7 | Dados de demonstração | [demo-data.md](demo-data.md) |
| 8 | Legendas pt-BR | [assets/subtitles/](assets/subtitles/) |
| 9 | Roteiro do vídeo final | [final-video/complete-erp-guide.md](final-video/complete-erp-guide.md) |
| 10 | Checklist de produção e validação | [production-checklist.md](production-checklist.md) |

## Vídeos

| # | Vídeo | Duração | Exige correção |
|---|---|---|---|
| 01 | [Introdução ao Piuba Pescados](modules/01-introduction.md) | 03:13 |  |
| 02 | [Configurações e estrutura da fazenda](modules/02-settings.md) | 03:12 |  |
| 03 | [Tanques](modules/03-tanks.md) | 02:52 |  |
| 04 | [Lotes](modules/04-batches.md) | 02:51 | Cena 7 (B1) |
| 05 | [Povoamento](modules/05-stockings.md) | 02:21 | B1 |
| 06 | [Transferência](modules/06-transfers.md) | 02:40 |  |
| 07 | [Arraçoamento](modules/07-feedings.md) | 02:30 |  |
| 08 | [Biometria](modules/08-biometry.md) | 02:24 |  |
| 09 | [Mortalidade](modules/09-mortality.md) | 02:18 |  |
| 10 | [Sensores e qualidade da água](modules/10-sensors-water-quality.md) | 03:40 |  |
| 11 | [Estoque e insumos](modules/11-inventory.md) | 03:33 |  |
| 12 | [Compras e fornecedores](modules/12-purchases-suppliers.md) | 03:55 |  |
| 13 | [Financeiro](modules/13-financial.md) | 03:03 |  |
| 14 | [Clientes e vendas](modules/14-customers-sales.md) | 03:23 |  |
| 15 | [Despesca e produção](modules/15-harvest-production.md) | 03:30 |  |
| 16 | [Relatórios e indicadores](modules/16-reports.md) | 03:36 |  |
| 17 | [Alertas e monitoramento](modules/17-alerts.md) | 02:43 |  |
| Final | [Conhecendo o Piuba Pescados de ponta a ponta](final-video/complete-erp-guide.md) | 10:49 | B1 |

Total: 62:41.

Durações calculadas a 140 palavras por minuto, com pausa para as ações na tela.

## Direção visual

| Uso | Cor |
|---|---|
| Fundo | `#FFFFFF` |
| Cards | `#F1FAF9` |
| Texto principal | `#0B2545` |
| Texto secundário | `#5B7A8C` |
| Bordas | `#DCEAEA` |
| Teal, teal escuro, teal suave | `#0EA5A0`, `#0B7A76`, `#E3F7F5` |
| Coral, coral escuro | `#FF6B4A`, `#E14F2F` |
| Âmbar | `#FFB238` |

Esta paleta vale para cartelas, legendas e marcações. As telas do sistema aparecem como são.

- **Captura:** 1920×1080 ou maior, 16:9, 30 fps. Navegador em tela cheia, zoom de 100%, tema claro, sem favoritos nem extensões.
- **Cursor:** sempre visível, com movimento contínuo e parada de meio segundo antes do clique.
- **Zoom:** de 100% até 120% em listas e até 130% em modais, em 0,6 s. Volte ao enquadramento cheio depois de salvar.
- **Destaque de ação:** contorno teal de 3 px no botão ou campo. Um destaque por vez.
- **Atenção:** âmbar para cuidado. Coral só para erro ou valor crítico.
- **Transições:** fade de 0,3 s entre blocos e corte seco dentro da mesma tela.
- **Cartelas:** título em `#0B2545` sobre fundo branco, com faixa teal. Até 7 palavras.
- **Legendas:** até duas linhas, texto branco sobre faixa `#0B2545` a 85%, sem cobrir os botões do rodapé dos modais.
- **Digitação longa:** acelere em até 2x, sem cortar o clique em salvar.

## Narração

- Voz clara, em ritmo de conversa, cerca de 140 palavras por minuto.
- Fale com quem está vendo o sistema pela primeira vez. Explique termos como biomassa e conversão alimentar no primeiro uso.
- Pronuncie "Piuba" sempre da mesma forma em todos os vídeos e valide com a equipe antes de gravar.
- Leia os nomes de botões como estão na tela.

## Estrutura

```
docs/onboarding/
  README.md                 índice, direção visual e narração
  feature-matrix.md         inventário, status e limitações
  demo-data.md              fazenda fictícia e carga inicial
  production-checklist.md   preparação, gravação e validação
  modules/                  17 roteiros
  final-video/              roteiro do vídeo final
  assets/storyboard/        cena a cena, com tempos
  assets/subtitles/         legendas .srt
  assets/screenshots/       capturas (a produzir)
  assets/audio/             narração (a produzir)
```

As legendas usam tempos estimados. Depois de gravar a voz, sincronize de novo. Se mudar uma fala no roteiro, mude também no `.srt`.
