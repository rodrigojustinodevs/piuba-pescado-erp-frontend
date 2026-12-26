# Vídeo 03: Tanques

| | |
|---|---|
| Duração estimada | 02:52 |
| Público-alvo | Gerentes e administradores. Operadores apenas consultam. |
| Pré-requisitos | Vídeo 02. Perfil Gerente ou superior. Vaga de tanque ativo no plano. |
| Storyboard | [03-tanks.md](../assets/storyboard/03-tanks.md) |
| Legendas | [03-tanks.pt-BR.srt](../assets/subtitles/03-tanks.pt-BR.srt) |

## Objetivo de aprendizagem

Cadastrar, consultar, editar e desativar um tanque.

## Dados de demonstração

Novo tanque `Viveiro 05`, tipo Tanques de Terra, capacidade `1800000` litros (1.800 m³), localização `Setor Sul`, status Ativo. Para desativar e reativar: `Viveiro 04`.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Viveiros** > **Viveiros**. A tela se chama **Tanques**.
2. Clique em **Novo Tanque**.
3. Preencha **Nome**, **Tipo de tanque**, **Capacidade (litros)**, **Localização** e **Status**; clique em **Cadastrar**.
4. Busque `Viveiro 05` e abra **Visualizar** no menu do cartão.
5. No `Viveiro 04`, abra **Editar**, mude **Status** para **Ativo** e clique em **Salvar alterações**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/company/tanks` | Cartela; corta para a lista |
| 2 | `/company/tanks` | Clicar em **Viveiros** > **Viveiros** |
| 3 | Lista de tanques | Mostrar busca e filtros |
| 4 | Modal **Novo Tanque** | Clicar em **Novo Tanque**; preencher **Nome** e **Tipo de tanque** |
| 5 | Modal **Novo Tanque** | Digitar `1800000` em **Capacidade (litros)** |
| 6 | Modal **Novo Tanque** | Preencher **Localização** e **Status**; clicar em **Cadastrar** |
| 7 | Detalhes do tanque | Buscar `Viveiro 05`; menu > **Visualizar** |
| 8 | Modal de edição | `Viveiro 04` > **Editar** > **Status** **Ativo** > **Salvar alterações** |
| 9 | Lista de tanques | Voltar à lista |
| 10 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> O tanque é o ponto de partida da produção. É nele que o lote vive, e é a capacidade dele que mostra se há peixe demais na água. Um cadastro bem feito aqui evita erro em todo o resto.

### Apresentação

**Cena 2** (00:19)

> No menu, abra Viveiros. No alto da tela aparecem o total de tanques, os ativos e os inativos. A barra acima mostra quantos tanques ativos o seu plano permite.

**Cena 3** (00:37)

> Você pode buscar por nome, tipo ou localização, e filtrar por tipo e por status.

### Demonstração

**Cena 4** (00:48)

> Clique em Novo Tanque. Dê um nome fácil de reconhecer no campo, como Viveiro 05, e escolha o tipo. O nosso é um tanque de terra.

**Cena 5** (01:07)

> Atenção à capacidade: ela é informada em litros. Um viveiro de mil e oitocentos metros cúbicos tem um milhão e oitocentos mil litros.

**Cena 6** (01:24)

> Informe a localização, que também é obrigatória, deixe o status como Ativo e clique em Cadastrar. Pronto: o tanque já está na lista.

**Cena 7** (01:41)

> Para conferir, abra o menu do cartão e clique em Visualizar. A capacidade aparece em litros e em metros cúbicos.

**Cena 8** (01:56)

> Para mudar qualquer informação, use Editar. O Viveiro 04 estava inativo, em preparo. Agora ele volta para a produção: status Ativo e Salvar alterações. Para tirar um tanque de uso sem apagar o histórico, faça o contrário e marque como Inativo.

### Regras

**Cena 9** (02:23)

> Cada tanque recebe um lote ativo por vez. Quando está ocupado, ele deixa de aparecer nas opções de um novo lote. E tanque inativo não conta no limite do plano.

### Encerramento

**Cena 10** (02:39)

> Agora você sabe cadastrar, consultar, editar e desativar um tanque. No próximo vídeo, vamos criar o lote que vai ocupar o Viveiro 05.

## Regras de negócio

- Nome com pelo menos 3 letras e capacidade maior que zero. A localização é obrigatória, embora o campo não tenha asterisco.
- A capacidade é digitada em litros: 1 m³ = 1.000 litros. Ela entra no cálculo da densidade do lote.
- Cada plano tem um limite de tanques ativos. Tanque inativo não ocupa vaga.
- Um tanque recebe um lote ativo por vez. Tanque ocupado não aparece ao criar lote nem como destino de transferência.

## Resultado esperado

`Viveiro 05` na lista, ativo, com 1.800 m³ nos detalhes, e o contador do plano atualizado.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Cartões **Total de Tanques**, **Ativos**, **Inativos** |
| 3 | Busca, tipo e status |
| 4 | Botão e campos |
| 5 | Campo + legenda "1.800 m³ = 1.800.000 litros" |
| 6 | Botão **Cadastrar** e aviso de sucesso |
| 7 | Capacidade em litros e m³ |
| 8 | Campo **Status** |
| 9 | Barra do plano |
| 10 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- O status Manutenção aparece no filtro e no indicador, mas não pode ser escolhido no cadastro. Não demonstrar como ação.
- A lista não mostra ocupado ou livre. Para essa visão, use o **Relatório de Viveiros** (vídeo 16).
- Usar o modal **Visualizar**. Na página de detalhes do tanque, o botão Desativar exclui o registro.

## Próximo vídeo

Lotes
