# Vídeo 02: Configurações e estrutura da fazenda

| | |
|---|---|
| Duração estimada | 03:12 |
| Público-alvo | Quem administra a empresa. |
| Pré-requisitos | Vídeo 01. Perfil Administrador da empresa para editar os dados; Administrador para criar usuários. |
| Storyboard | [02-settings.md](../assets/storyboard/02-settings.md) |
| Legendas | [02-settings.pt-BR.srt](../assets/subtitles/02-settings.pt-BR.srt) |

## Objetivo de aprendizagem

Conferir os dados da empresa e as unidades de medida, escolher os alertas e cadastrar uma pessoa da equipe com o perfil certo.

## Dados de demonstração

Empresa `Fazenda Modelo Piuba`, CNPJ `99.000.001/0001-01`, e-mail `contato@fazendamodelo.example.com`. Nova usuária: `Lia Fontes`, `lia@fazendamodelo.example.com`, cargo Operador de Campo, perfil Operador.

Base completa em [demo-data.md](../demo-data.md).

## Passo a passo

1. Abra **Administração** > **Configurações**, aba **Geral**.
2. Confira **Nome fantasia**, **CNPJ**, contato, **Fuso horário**, **Formato de data** e **Endereço**.
3. Em **Unidades de medida**, confira **Peso**, **Volume** e **Temperatura**.
4. Clique em **Salvar alterações**.
5. Na aba **Notificações**, veja as categorias e os canais.
6. Abra **Administração** > **Usuários** e clique em **Novo Usuário**.
7. Preencha **Nome**, **E-mail**, **Cargo**, **Perfil de acesso** e **Status**; clique em **Cadastrar**.
8. No menu da linha, mostre **Alterar perfil**.

## Sequência de telas

| Cena | Tela | Ação |
|---|---|---|
| 1 | Cartela + `/dashboard/configuracoes` | Cartela; corta para Configurações |
| 2 | Configurações, aba **Geral** | Abrir **Administração** e clicar em **Configurações** |
| 3 | **Dados da organização** | Percorrer os campos; ajustar **Telefone** |
| 4 | **Unidades de medida** | Mostrar **Peso**, **Volume** e **Temperatura** |
| 5 | Configurações | Clicar em **Salvar alterações** |
| 6 | Aba **Notificações** | Abrir a aba e percorrer a lista |
| 7 | `/dashboard/usuarios` | Clicar em **Usuários** e em **Novo Usuário** |
| 8 | Modal **Novo Usuário** | Preencher os dados de `Lia Fontes`; clicar em **Cadastrar** |
| 9 | Lista de usuários | Aproximar a nova linha; abrir o menu da linha |
| 10 | Cartela de perfis | Quatro perfis, um por vez |
| 11 | Cartela final | Resumo |

## Roteiro de narração

### Abertura

**Cena 1** (00:00)

> Antes de lançar a produção, vale arrumar a casa. Com os dados da empresa corretos e cada pessoa com o acesso certo, os registros ficam organizados desde o primeiro dia. É isso que vamos fazer agora.

### Apresentação

**Cena 2** (00:18)

> No menu Administração, clique em Configurações. A aba Geral reúne os dados da organização e as unidades de medida. A aba Notificações trata dos alertas.

### Demonstração

**Cena 3** (00:34)

> Confira o nome fantasia, o CNPJ, o e-mail e o telefone. Esses dados aparecem em relatórios e documentos. Veja também o fuso horário, o formato de data e o endereço.

**Cena 4** (00:56)

> Em Unidades de medida, você escolhe como quer ver peso, volume e temperatura. Isso muda apenas a exibição. Os valores já registrados continuam os mesmos.

**Cena 5** (01:13)

> Quando terminar, clique em Salvar alterações. O botão só fica disponível quando existe algo para salvar.

**Cena 6** (01:25)

> Na aba Notificações, cada linha é um tipo de alerta: oxigênio, amônia, mortalidade, alimentação e outros. Deixe ativo o que a sua equipe precisa acompanhar. Um tipo desligado não gera alerta.

**Cena 7** (01:45)

> Agora, a equipe. Em Usuários, clique em Novo Usuário.

**Cena 8** (01:54)

> Vamos cadastrar Lia Fontes, que faz os lançamentos no campo. Preencha nome, e-mail e cargo. Em Perfil de acesso, escolha Operador. Confirme o status Ativo e clique em Cadastrar.

### Regras

**Cena 9** (02:21)

> A pessoa já aparece na lista. Para o primeiro acesso, ela entra na tela de login, clica em "Esqueceu a senha?" e define a própria senha. Se a função mudar, use Alterar perfil.

**Cena 10** (02:40)

> O Operador registra o dia a dia. O Gerente também corrige lançamentos e acompanha relatórios. O Administrador cuida de usuários e do financeiro. E o Administrador da empresa altera as configurações. Dê a cada pessoa só o acesso de que ela precisa.

### Encerramento

**Cena 11** (03:02)

> Empresa conferida, alertas escolhidos e equipe cadastrada. No próximo vídeo, vamos cadastrar os tanques da fazenda.

## Regras de negócio

- As unidades mudam só a exibição. Os valores já registrados não são convertidos no banco.
- Categoria de notificação desligada não gera alerta.
- A senha da nova pessoa é aleatória e ninguém a vê. Ela define a própria senha em **Esqueceu a senha?**, na tela de login.
- Operador lança a rotina, mas não edita nem exclui registros de produção. Gerente edita e aprova. Administrador cuida de usuários e financeiro. Administrador da empresa também altera as configurações.
- O número de usuários depende do plano: 1 no Free, 3 no Starter, 8 no Professional e ilimitado no Enterprise.

## Resultado esperado

Dados da empresa conferidos e `Lia Fontes` na lista, como Operador e Ativo.

## Transições e destaques visuais

| Cena | Destaque |
|---|---|
| 1 | Título |
| 2 | Abas no topo |
| 3 | Campos **Nome fantasia** e **CNPJ** |
| 4 | Aviso abaixo dos campos |
| 5 | Botão |
| 6 | Colunas **Ativo**, **No sistema**, **E-mail** e **Frequência** |
| 7 | Botão **Novo Usuário** |
| 8 | **Perfil de acesso** |
| 9 | Colunas **Perfil** e **Status**; **Alterar perfil** |
| 10 | Operador, Gerente, Administrador, Administrador da empresa |
| 11 | Próximo vídeo |

Transições, zoom e cores seguem o [guia visual](../README.md#direção-visual).

## Cuidados na gravação

- As abas Segurança, Aparência e Dados só aparecem para o Administrador global. Não citar no vídeo.
- Não prometer alertas por SMS ou WhatsApp: a própria tela informa que ainda não há integração.
- Cadastro de novas empresas é tela exclusiva do Administrador global. Fica fora do vídeo.

## Próximo vídeo

Tanques
