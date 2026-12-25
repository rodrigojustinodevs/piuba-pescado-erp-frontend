# Inventário e matriz de funcionalidades

Leitura do código em 21/12/2026. "Funcional" quer dizer que tela, rota e regra existem e se encaixam no código. Nenhum fluxo foi executado nesta etapa.

## Inventário dos módulos

| Grupo do menu | Telas | Vídeo |
|---|---|---|
| Acesso | Login, recuperação e redefinição de senha | 01 |
| Geral | Dashboard | 01 |
| Viveiros | Viveiros (título "Tanques") | 03 |
| Viveiros | Sensores, Monitoramento, Qualidade da água | 10 |
| Produção | Lotes, Espécies | 04 |
| Produção | Povoamentos | 05 |
| Produção | Transferências | 06 |
| Produção | Alimentações | 07 |
| Produção | Biometrias | 08 |
| Produção | Mortalidades | 09 |
| Produção | Despescas | 15 |
| Produção | Alertas | 17 |
| Insumos & Estoque | Insumos/Produtos, Estoques, Movimentações de estoque | 11 |
| Insumos & Estoque | Compras, Fornecedores | 12 |
| Financeiro | Categorias financeiras, Transações financeiras | 13 |
| Comercial | Clientes, Vendas | 14 |
| Relatórios | Produção, Comercial, Financeiro, Estoque, Viveiros | 16 |
| Administração | Usuários, Configurações | 02 |
| Administração | Assinatura (planos, contratação, faturas) | Fora do escopo pedido |
| Operação | Empresas/Fazendas, só para o Administrador global | Fora do escopo pedido |

## Matriz de funcionalidades

- **F**: implementada e funcional
- **P**: implementada parcialmente
- **N**: não implementada na tela
- **D**: funcional, mas depende de perfil, plano ou configuração

| Módulo | Funcionalidade | Status | Observação |
|---|---|---|---|
| Acesso | Login e recuperação de senha | F | A recuperação depende do envio de e-mail do ambiente |
| Acesso | Troca de empresa | D | Só para quem tem mais de uma empresa |
| Cabeçalho | Sino de alertas e Sair | F | |
| Cabeçalho | Busca geral, Perfil e Configurações no menu da conta | N | Aparecem, mas não têm ação |
| Dashboard | Indicadores dos últimos 7 dias | F | |
| Configurações | Dados da organização e unidades | D | Edição só para Administrador da empresa |
| Configurações | Notificações por categoria | P | Categoria desligada bloqueia o alerta. A tela informa que os canais ainda são só registrados |
| Configurações | Segurança, Aparência e Dados | D | Só Administrador global. Backup e retenção: "Em breve" |
| Usuários | Cadastro, edição e perfil | D | Administrador ou superior. Excluir: Administrador da empresa. Limite por plano |
| Tanques | Cadastro, edição, ativo e inativo, detalhes | D | Gerente ou superior. Limite de tanques ativos por plano |
| Tanques | Manutenção | P | Existe como filtro e indicador, mas não no formulário |
| Tanques | Ocupado e livre | P | Só no Relatório de Viveiros e nas listas de seleção |
| Lotes | Cadastro simples, edição, detalhes | F | |
| Lotes | Distribuição em vários viveiros | P | Cria lotes, povoamentos e conta a pagar. Peso médio em gramas (B1) |
| Lotes | Histórico operacional em linha do tempo | N | Consulte as telas de cada operação |
| Lotes | Finalizar pelo cadastro do lote | N | Encerra por despesca ou colheita total |
| Lotes | Plano de Manejo (IA) | D | Cota por plano. Em alteração neste branch; fora dos roteiros |
| Povoamentos | Registro e consulta | F | Peso médio em gramas (B1) |
| Povoamentos | Fornecedor, nota, GTA e temperatura | N | A API aceita; a tela não tem os campos |
| Transferências | Parcial, agendada e cancelada | F | |
| Transferências | Total do lote | P | A tela avisa sobre problema conhecido |
| Alimentações | Registro, recomendação e baixa no estoque | F | O saldo mostrado no campo não é o real (L1) |
| Alimentações | Filtro por tipo de ração | N | Não altera a lista |
| Biometrias | Registro com conversão, densidade e ração | F | Exige alimentação anterior |
| Mortalidades | Registro com causa e severidade | F | Não há campo de responsável |
| Mortalidades | Fotos | D | Gerente ou superior, só no cadastro |
| Sensores | Cadastro e leituras manuais | D | Gerente ou superior |
| Sensores | Leitura automática | D | Depende de equipamento integrado |
| Qualidade da água | Medição, faixas e alerta | F | |
| Qualidade da água | Tendência | N | As setas são sorteadas a cada exibição |
| Alertas | Lista, encerramento automático e manual | F | Marcar como resolvido: Gerente ou superior |
| Alertas | Estoque baixo | P | L2 |
| Insumos | Cadastro, filtros e mínimo | F | |
| Estoques | Locais e movimentações | D | Plano com estoque. Saldo separado (L1) |
| Compras | Pedido, recebimento parcial e total, pagamentos | F | |
| Compras | Despesa automática no Financeiro | N | L3 |
| Fornecedores | Cadastro e avaliação | F | |
| Financeiro | Categorias e transações | D | Lançar: Administrador. Plano Professional ou superior |
| Financeiro | Contas bancárias e conciliação | N | |
| Financeiro | Marcar atraso pelo vencimento | N | O status é manual |
| Clientes | Cadastro e limite de crédito | F | |
| Vendas | Venda com um item e conta a receber | F | Lote e povoamento obrigatórios |
| Vendas | Venda vinculada a uma despesca | N | A API aceita; a tela não envia (L5) |
| Vendas | Vários itens | N | A API recusa mais de um |
| Vendas | Registrar recebimento e entrega | N | L4 |
| Vendas | Emissão de nota fiscal | N | Só guarda o número |
| Despescas | Parcial, total e classes de tamanho | F | Total encerra o lote |
| Relatórios | Produção, Viveiros | D | Gerente ou superior |
| Relatórios | Comercial | P | Recebido fica zerado (L4) |
| Relatórios | Estoque | D | Plano com estoque. "Abaixo do mínimo" afetado por L2 |
| Relatórios | Financeiro | D | Administrador e plano Professional ou superior |
| Relatórios | PDF | D | Plano Starter ou superior; processamento em fila |

## Perfis

| Tarefa | Operador | Gerente | Administrador | Administrador da empresa |
|---|---|---|---|---|
| Lançar rotina de produção | Sim | Sim | Sim | Sim |
| Corrigir registros de produção | Não | Sim | Sim | Sim |
| Tanques, sensores, estoque, compras, despescas | Consulta | Sim | Sim | Sim |
| Relatórios | Não | Todos, menos o financeiro | Todos | Todos |
| Lançar no Financeiro | Não | Consulta | Sim | Sim |
| Criar usuários | Não | Consulta | Sim | Sim |
| Alterar configurações da empresa | Não | Não | Não | Sim |

## Correção e limitações

### B1: unidade do peso no povoamento (corrigido no frontend)

- **Problema:** a tela pedia o peso médio em kg, mas a API calcula em gramas. Isso distorcia a primeira conversão alimentar e a biomassa disponível para venda.
- **Correção:** formulários, lista e detalhes do povoamento e os dois formulários de distribuição agora usam gramas. A biomassa exibida é quantidade × gramas ÷ 1.000.
- **Dados antigos:** povoamentos salvos com o valor em kg não foram convertidos e precisam de revisão. O valor de entrada também fica guardado à parte na API.

### B2 a B4: achados do ensaio de 22/12/2026 (corrigidos no frontend)

- **B2, datas:** a mortalidade era gravada um dia antes, e a lista de biometrias mostrava um dia a menos. Mortalidades já gravadas podem ter a data errada e precisam de revisão.
- **B3, lote:** "Criar lote" sem descrição não fazia nada, porque a mensagem de erro nunca aparecia. A descrição agora é opcional, e as mensagens de validação aparecem.
- **B4, dashboard:** a temperatura das últimas leituras mostrava o texto `\u00A0`.

### Limitações que mudam o que o vídeo pode dizer

| Código | Limitação | Como o roteiro trata |
|---|---|---|
| L1 | Há três números de estoque independentes: o do cadastro do insumo (manual), o de cada local (movimentações manuais) e o de compras e alimentações. A dica "Saldo em estoque" da alimentação usa o do cadastro | O vídeo 11 separa os dois fluxos e aponta o Relatório de Estoque como saldo do fluxo de compras e ração |
| L2 | O alerta de estoque baixo usa um mínimo que nasce zerado no recebimento da compra e não pode ser editado na tela | Nenhum vídeo mostra esse alerta |
| L3 | Compra, recebimento e pagamento não criam lançamento no Financeiro | Vídeos 12 e 13 ensinam a lançar a despesa |
| L4 | Não há tela para registrar o recebimento da venda. Pagar a conta no Financeiro não muda a venda nem o Recebido do Relatório Comercial | Vídeo 14 registra o pagamento só no Financeiro; o 16 não mostra Recebido |
| L5 | A biomassa disponível para venda desconta o peixe já despescado e, de novo, o peso já vendido do povoamento. Depois de vender e despescar 3.400 kg do TIL-01, restam 4.760 kg vivos, mas a API aceita no máximo 2.040 kg (1.360 kg mais 50% de tolerância). A API resolve isso quando a venda informa a despesca, mas a tela não envia esse vínculo | As duas vendas do TIL-01 são registradas antes da primeira despesca |
| L6 | Corrigida na API em 22/12/2026, ainda sem publicar. O Relatório de Produção usava o peso atual do povoamento como peso inicial, o que esvaziava o FCA e zerava o GPD | Gravar o vídeo 16 e a cena 19 do vídeo final só com a API corrigida. FCA esperado do TIL-01: 1,55 |
| L7 | Corrigida na API em 22/12/2026, ainda sem publicar. Os relatórios de Produção e de Viveiros descontavam duas vezes os peixes de uma transferência parcial | Gravar o vídeo 16 e as cenas 19 e 20 do vídeo final só com a API corrigida. Origem do BER-03 esperada: 9.500 vivos |
| L8 | A conversão da biometria ignora a ração lançada no próprio dia | Os valores esperados usam 1,34 |

### Elementos para manter fora do quadro

- Busca geral, Perfil, Configurações no menu da conta e "Filtros avançados": sem ação.
- "Tendência" em Qualidade da água: valor aleatório.
- "Lista de Lotes" como título da lista de insumos: texto trocado.
- Filtros Inativo, Despescado e Perdido em Lotes: não correspondem aos status reais.
- Locais sem nome em Estoques, que podem surgir depois de receber compras. Confirmar no ensaio.
