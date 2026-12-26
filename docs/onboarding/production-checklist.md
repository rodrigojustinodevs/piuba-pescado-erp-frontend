# Checklist de produção e validação

## 1. Antes de tudo

- [ ] Versão gravada inclui a correção [B1](feature-matrix.md#correção-e-limitações): o campo mostra "Peso médio (g)". Inclui também B2 a B4.
- [ ] Versão do frontend e da API anotada. Gravar todos os vídeos na mesma versão.
- [ ] Limitações L1 a L8 relidas. Se alguma foi corrigida, atualizar o roteiro.
- [ ] Pronúncia de "Piuba" validada.

## 2. Ambiente

- [ ] Banco descartável, sem dados de clientes. O `e2e/env.sh up` do frontend cria um banco próprio.
- [ ] Plano com estoque, financeiro e PDF.
- [ ] Fila de processamento ativa, para o PDF do vídeo 16.
- [ ] Carga de [demo-data.md](demo-data.md) lançada, com D igual ao dia da gravação.
- [ ] Cópia do banco no ponto inicial, para refazer cenas e gravar o vídeo final.
- [ ] Nenhum alerta pendente além do previsto no roteiro.
- [ ] Senhas fora do repositório e fora do vídeo.

## 3. Ensaio de cada vídeo

- [ ] Passo a passo executado do início ao fim.
- [ ] Botões, campos e mensagens iguais aos do roteiro.
- [ ] Valores calculados iguais aos da tabela de conferência.
- [ ] Itens de "Cuidados na gravação" fora do quadro.
- [ ] Estado do banco restaurado depois do ensaio.

## 4. Ordem de gravação

Grave de 01 a 17 em sequência, porque cada vídeo usa o resultado do anterior. Três pontos exigem atenção:

- [ ] **Vídeos 07 e 08 no mesmo dia D.** A conversão alimentar depende da ração dos últimos 7 dias.
- [ ] **Entre os vídeos 14 e 15**, registrar fora da gravação a segunda venda do TIL-01: 4.760 kg. Depois da despesca parcial, a API recusa essa venda (L5).
- [ ] **Antes do vídeo final**, restaurar a cópia do banco no ponto inicial.

## 5. Captura e áudio

- [ ] 1920×1080 ou maior, 16:9, 30 fps, tema claro, navegador limpo.
- [ ] Notificações do computador desligadas.
- [ ] Capturas em `assets/screenshots/`, com o nome indicado no storyboard.
- [ ] Narração em WAV, 48 kHz, um arquivo por vídeo, em `assets/audio/`.
- [ ] Volume final perto de -16 LUFS, sem ruído de fundo.

## 6. Edição

- [ ] Paleta, zoom e destaques conforme o [guia visual](README.md#direção-visual).
- [ ] Legendas sincronizadas com a voz gravada.
- [ ] Nenhuma legenda cobre botão ou campo em uso.
- [ ] Cartela final cita o próximo vídeo correto.

## 7. Validação final

- [ ] O fluxo aparece completo: abrir, preencher, salvar e consultar.
- [ ] Nenhuma função inexistente é citada ou sugerida.
- [ ] Nenhum dado real, senha, e-mail pessoal ou endereço interno aparece.
- [ ] Números iguais entre módulos e vídeo final.
- [ ] Uma pessoa que nunca usou o sistema assistiu e repetiu a operação sem ajuda.
- [ ] Vídeo final entre 8 e 15 minutos.

## 8. Acompanhamento

| Vídeo | Ensaio | Captura | Voz | Edição | Legenda | Aprovado |
|---|---|---|---|---|---|---|
| 01 | | | | | | |
| 02 | | | | | | |
| 03 | | | | | | |
| 04 | | | | | | |
| 05 | | | | | | |
| 06 | | | | | | |
| 07 | | | | | | |
| 08 | | | | | | |
| 09 | | | | | | |
| 10 | | | | | | |
| 11 | | | | | | |
| 12 | | | | | | |
| 13 | | | | | | |
| 14 | | | | | | |
| 15 | | | | | | |
| 16 | | | | | | |
| 17 | | | | | | |
| Final | | | | | | |
