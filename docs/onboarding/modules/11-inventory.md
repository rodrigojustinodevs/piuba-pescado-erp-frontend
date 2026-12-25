# Vídeo 11: Estoque e insumos

| | |
|---|---|
| Duração estimada | 03:33 |
| Público-alvo | Responsáveis pelo almoxarifado, gerentes e administradores. |
| Pré-requisitos | Vídeo 02. Plano com estoque (Starter ou superior). Perfil Gerente ou superior. |
| Storyboard | [11-inventory.md](../assets/storyboard/11-inventory.md) |
| Legendas | [11-inventory.pt-BR.srt](../assets/subtitles/11-inventory.pt-BR.srt) |

## Objetivo de aprendizagem

Cadastrar um insumo e um local de armazenamento, movimentar o saldo do local e consultar entradas e saídas.

## Dados de demonstração

Insumo `Probiótico para água`, SKU `PRO-01`, categoria Probiótico, unidade Kg, custo `38`, estoque atual `0`, mínimo `10`. Local `Sala de Insumos`, código `ARM-02`, tipo Depósito, localização `Sede`, responsável `Lia Fontes`, capacidade `2000`. Movimentos: entrada de `40` kg (motivo `Saldo inicial`) e saída de `5` kg (motivo `Aplicação no Viveiro 02`).

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Insumos & Estoque** > **Insumos/Produtos** e clique em **Novo Item**.
2. Preencha **SKU**, **Nome**, **Categoria**, **Unidade**, **Custo unitário (R$)**, **Estoque atual** e **Estoque mínimo**; clique em **Cadastrar produto**.
3. Abra **Estoques**, clique em **Novo Local**, preencha e clique em **Cadastrar local**.
4. No menu do local, clique em **Movimentar**; registre a entrada e depois a saída.
5. Abra **Movimentações de estoque** e mostre as entradas por compra e as saídas por alimentação.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/supplies` | Cartela; corta para a lista |
| 2 | `/company/supplies` | Abrir **Insumos & Estoque** > **Insumos/Produtos** |
| 3 | Modal **Novo Insumo / Produto** | Clicar em **Novo Item**; preencher **SKU**, **Nome**, **Categoria**, **Unidade** |
| 4 | Modal **Novo Insumo / Produto** | Preencher custo, **Estoque atual** e **Estoque mínimo**; **Cadastrar produto** |
| 5 | Modal **Novo local de armazenamento** | **Estoques** > **Novo Local**; preencher; **Cadastrar local** |
| 6 | Modal **Registrar movimentação** | **Movimentar**; **Entrada**; `40` kg; **Motivo**; **Registrar movimentação** |
| 7 | Modal **Registrar movimentação** | **Saída**; `5` kg; motivo; registrar |
| 8 | `/company/stock-transactions` | Abrir **Movimentações de estoque**; filtrar por tipo |
| 9 | Cartela animada | Compra recebida → estoque → alimentação |
| 10 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Ficar sem ração no meio do ciclo é um problema que dá para evitar. Com os insumos cadastrados e as movimentações registradas, você sabe o que tem, onde está e para onde foi.

### Apresentação

**Cena 2** (00:17)

> Em Insumos e Estoque, abra Insumos e Produtos. Aqui ficam as rações, os probióticos, os medicamentos, as embalagens e também o que você vende. Dá para filtrar por categoria e por status.

### Demonstração

**Cena 3** (00:36)

> Clique em Novo Item. O código é PRO-01 e o nome é Probiótico para água. Escolha a categoria Probiótico e a unidade quilo.

**Cena 4** (00:59)

> Informe o custo, o estoque atual e o estoque mínimo. O mínimo ajuda a enxergar, na lista, os itens que pedem reposição. Clique em Cadastrar produto.

**Cena 5** (01:20)

> Em Estoques, você cadastra os lugares onde guarda as coisas: armazém, câmara fria, silo, depósito ou campo. Clique em Novo Local, preencha o código, o nome, o tipo, a localização e o responsável, e clique em Cadastrar local.

**Cena 6** (01:53)

> Para lançar o que entrou, abra o menu do local e clique em Movimentar. O tipo é Entrada, o insumo é o probiótico, a quantidade é quarenta quilos. Escreva o motivo e registre.

**Cena 7** (02:20)

> Agora uma saída: cinco quilos aplicados no Viveiro 02. Repare que o sistema mostra o saldo do local antes de você confirmar. Ficam trinta e cinco quilos.

**Cena 8** (02:42)

> Em Movimentações de estoque está o histórico das compras recebidas e da ração usada na alimentação. A coluna Referência mostra de onde veio cada registro.

### Regras

**Cena 9** (03:00)

> Guarde esta ideia: quando você recebe uma compra, o insumo entra no estoque. Quando registra uma alimentação, ele sai. O saldo desse fluxo está no Relatório de Estoque. Já o botão Movimentar controla o que está guardado em cada local.

### Encerramento

**Cena 10** (03:21)

> Você cadastrou um insumo, criou um local e registrou movimentações. No próximo vídeo, vamos comprar ração: do pedido ao pagamento.

## Regras de negócio

- Tipos de movimentação: Entrada, Saída, Ajuste manual e Transferência. No ajuste, o número informado passa a ser o saldo.
- A saída não pode ser maior que o saldo do insumo naquele local.
- Compra recebida abastece o estoque do insumo, e a alimentação dá baixa nele. Esse saldo aparece no **Relatório de Estoque**.
- O saldo por local, das movimentações manuais, é um controle separado do estoque de compras e alimentações.
- O item aparece como Estoque Baixo quando o estoque atual informado no cadastro é igual ou menor que o mínimo.

## Resultado esperado

Insumo cadastrado, local criado e saldo de 35 kg na `Sala de Insumos`.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Cartões e abas **Insumos** e **Produtos** |
| 3 | Campos |
| 4 | **Estoque mínimo** |
| 5 | **Código**, **Tipo**, **Responsável** |
| 6 | **Tipo de movimentação** |
| 7 | Saldo atual neste local |
| 8 | Colunas **Direção** e **Referência** |
| 9 | Setas |
| 10 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- Há três números de estoque que não conversam entre si: o do cadastro, o do local e o de compras e alimentações. Não diga que um atualiza o outro (limitação L1).
- Não prometer aviso automático de ração acabando: não há onde definir o mínimo que dispara esse alerta (limitação L2).
- O quadro da lista de insumos traz o título "Lista de Lotes". Enquadre abaixo dele.
- Compras recebidas podem aparecer em Estoques como linhas sem código e sem nome. Use a busca por `ARM` antes de gravar.

## Próximo vídeo

Compras e fornecedores
