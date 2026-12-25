# Dados de demonstração

Empresa, pessoas, documentos e contatos são fictícios. Os e-mails usam `example.com`. Os CNPJs só têm dígitos verificadores válidos para passar na validação: antes de publicar, confirme que não pertencem a ninguém.

**D** é o dia da gravação. D-7 é uma semana antes. Assim, os dados continuam coerentes em qualquer data.

## Empresa e pessoas

| Item | Valor |
|---|---|
| Empresa | Fazenda Modelo Piuba, CNPJ 99.000.001/0001-01 |
| Contato | contato@fazendamodelo.example.com, (88) 90000-0001 |
| Plano | Professional ou superior |
| Marina Duarte | Administrador da empresa, marina@fazendamodelo.example.com |
| Lia Fontes | Operador, lia@fazendamodelo.example.com (criada no vídeo 02) |

Guarde as senhas fora do repositório.

## Tanques

| Nome | Tipo | Litros | m³ | Local | No início |
|---|---|---|---|---|---|
| Berçário 01 | Tanques de Membrana | 250.000 | 250 | Setor Berçário | Ativo, com BER-03 |
| Viveiro 01 | Tanques de Terra | 2.000.000 | 2.000 | Setor Norte | Ativo, com TIL-01 |
| Viveiro 02 | Tanques de Terra | 2.000.000 | 2.000 | Setor Norte | Ativo, com TIL-02 |
| Viveiro 03 | Tanques de Terra | 1.500.000 | 1.500 | Setor Sul | Ativo, livre |
| Viveiro 04 | Tanques de Terra | 1.500.000 | 1.500 | Setor Sul | Inativo |
| Viveiro 05 | Tanques de Terra | 1.800.000 | 1.800 | Setor Sul | Criado no vídeo 03 |

## Espécie

Tilápia do Nilo: temperatura de 26 a 32 °C, oxigênio ideal 5 e crítico 3 mg/L, salinidade de 0 a 10 ppt, FCR esperado 1,5, taxa máxima 10%. Curva de crescimento: dia 0, 30 g; 28, 85 g; 56, 190 g; 84, 350 g; 112, 560 g; 140, 770 g; 154, 850 g.

## Lotes

| Lote | Viveiro | Entrada | Peixes | Peso inicial | Fase | Vivos no início |
|---|---|---|---|---|---|---|
| TIL-01 | Viveiro 01 | D-157 | 10.000 | 30 g | Pronto para despesca | 9.600 |
| TIL-02 | Viveiro 02 | D-84 | 8.000 | 30 g | Engorda | 7.850 |
| BER-03 | Berçário 01 | D-30 | 20.000 | 2 g | Berçário | 19.500 |
| TIL-04 | Viveiro 05 | D | 8.000 | 30 g | Criado nos vídeos 04 e 05 | 8.000 |

## Carga inicial, em ordem de lançamento

1. Tanques, espécie, categorias, insumos e fornecedor de carga.
2. Compras recebidas.
3. Lotes e povoamentos. Informe o peso em gramas.
4. Para cada período: alimentações, depois mortalidade e, por fim, a biometria.
5. Medições de água, transações financeiras e cliente de carga.
6. Só para o vídeo final: `Lia Fontes` (vídeo 02), `Rações Vale Verde LTDA` (vídeo 12) e `Peixaria Mar do Sertão LTDA` (vídeo 14), com os dados desses módulos. Nos vídeos de módulo, eles são criados em cena.

### Compras para formar o estoque

Fornecedor: Insumos Serra Azul LTDA, CNPJ 99.000.004/0001-37, contato Rui Prado, (88) 90000-0004, contato@serraazul.example.com.

| Insumo | SKU | Comprado | Preço/kg | Total | Consumo na carga | Saldo |
|---|---|---|---|---|---|---|
| Ração Tilápia 45% PB 1 mm | RAC-45-01 | 1.000 kg | R$ 6,90 | R$ 6.900,00 | 413 kg | 587 kg |
| Ração Tilápia 36% PB 4 mm | RAC-36-04 | 5.000 kg | R$ 4,65 | R$ 23.250,00 | 4.140 kg | 860 kg |
| Ração Tilápia 32% PB 6 mm | RAC-32-06 | 13.000 kg | R$ 3,95 | R$ 51.350,00 | 11.440 kg | 1.560 kg |

Registre as três compras em D-160, receba tudo e lance o pagamento. No cadastro dos insumos, informe o saldo desta tabela em **Estoque atual** e 1.000 kg em **Estoque mínimo**, para que a tela e o relatório mostrem o mesmo número.

### Períodos por lote

Lance a ração em partes iguais, uma por semana, dentro do período. A mortalidade vai em um registro na metade do período, com causa Manejo ou Desconhecida e severidade Baixa.

**TIL-01**

| Período | Ração | Lançamentos | Mortes | Biometria | Amostra | Vivos | Conversão |
|---|---|---|---|---|---|---|---|
| D-157 a D-129 | 36% PB | 4 de 205 kg = 820 kg | 120 | D-129: 85 g | 30 peixes, 2.550 g | 9.880 | 1,51 |
| D-129 a D-101 | 36% PB | 4 de 387,5 kg = 1.550 kg | 70 | D-101: 190 g | 30 peixes, 5.700 g | 9.810 | 1,50 |
| D-101 a D-73 | 32% PB | 4 de 585 kg = 2.340 kg | 60 | D-73: 350 g | 30 peixes, 10.500 g | 9.750 | 1,50 |
| D-73 a D-45 | 32% PB | 4 de 762,5 kg = 3.050 kg | 60 | D-45: 560 g | 30 peixes, 16.800 g | 9.690 | 1,50 |
| D-45 a D-17 | 32% PB | 4 de 757,5 kg = 3.030 kg | 60 | D-17: 770 g | 30 peixes, 23.100 g | 9.630 | 1,50 |
| D-17 a D-3 | 32% PB | 2 de 575 kg = 1.150 kg | 30 | D-3: 850 g | 30 peixes, 25.500 g | 9.600 | 1,50 |

**TIL-02**

| Período | Ração | Lançamentos | Mortes | Biometria | Amostra | Vivos | Conversão |
|---|---|---|---|---|---|---|---|
| D-84 a D-56 | 36% PB | 4 de 152,5 kg = 610 kg | 80 | D-56: 85 g | 30 peixes, 2.550 g | 7.920 | 1,40 |
| D-56 a D-28 | 36% PB | 4 de 290 kg = 1.160 kg | 40 | D-28: 190 g | 30 peixes, 5.700 g | 7.880 | 1,40 |
| D-28 a D-7 | 32% PB | 3 de 403,3 kg = 1.210 kg | 30 | D-7: 300 g | 30 peixes, 9.000 g | 7.850 | 1,40 |

**BER-03**

| Período | Ração | Lançamentos | Mortes | Biometria | Amostra | Vivos | Conversão |
|---|---|---|---|---|---|---|---|
| D-30 a D-16 | 45% PB | 2 de 65 kg = 130 kg | 300 | D-16: 8 g | 30 peixes, 240 g | 19.700 | 1,10 |
| D-16 a D-2 | 45% PB | 2 de 130 kg = 260 kg | 200 | D-2: 20 g | 30 peixes, 600 g | 19.500 | 1,11 |

Alimentações diárias recentes, lançadas depois da última biometria de cada lote:

| Lote | Dias | kg por dia | Ração |
|---|---|---|---|
| TIL-02 | D-6 a D-1 | 70 | 32% PB |
| TIL-01 | D-2 e D-1 | 120 | 32% PB |
| BER-03 | D-1 | 23 | 45% PB |

Os lançamentos semanais ficam muito acima da ração diária recomendada e podem abrir alertas. Os lançamentos diários, feitos por último, trazem o valor de volta ao normal e devem encerrar esses alertas. Confira a lista antes de gravar.

### Qualidade da água

Uma medição por dia, de D-7 a D-1, às 7h, nos Viveiros 01 e 02:

| Dia | pH | Oxigênio | Temperatura | Amônia | Salinidade | Turbidez |
|---|---|---|---|---|---|---|
| D-7 | 7,3 | 5,9 | 27,8 | 0,04 | 0,5 | 20 |
| D-6 | 7,4 | 5,8 | 28,0 | 0,04 | 0,5 | 21 |
| D-5 | 7,4 | 6,0 | 28,3 | 0,05 | 0,5 | 21 |
| D-4 | 7,5 | 5,7 | 28,6 | 0,05 | 0,5 | 22 |
| D-3 | 7,4 | 5,9 | 28,4 | 0,05 | 0,5 | 22 |
| D-2 | 7,3 | 5,8 | 28,1 | 0,05 | 0,5 | 21 |
| D-1 | 7,4 | 5,8 | 28,2 | 0,05 | 0,5 | 20 |

### Financeiro

Categorias: Venda de pescado (Receita), Compra de ração (Despesa), Compra de alevinos (Despesa), Folha de pagamento (Despesa). A categoria Energia elétrica é criada no vídeo 13.

| Descrição | Categoria | Valor | Status | Data |
|---|---|---|---|---|
| Ração para o ciclo | Compra de ração | R$ 81.500,00 | Pago | D-150 |
| Alevinos TIL-01 | Compra de alevinos | R$ 3.500,00 | Pago | D-157 |
| Alevinos TIL-02 | Compra de alevinos | R$ 2.800,00 | Pago | D-84 |
| Pós-larvas BER-03 | Compra de alevinos | R$ 2.400,00 | Pago | D-30 |
| Folha de pagamento, mês anterior | Folha de pagamento | R$ 6.800,00 | Pago | D-25 |
| Folha de pagamento, mês atual | Folha de pagamento | R$ 6.800,00 | Pendente | Vence em D+5 |

## Registros criados nas gravações

| Vídeo | Registro | Conferência |
|---|---|---|
| 03 | Viveiro 05; Viveiro 04 reativado | 6 tanques ativos |
| 04 e 05 | TIL-04, 8.000 peixes de 30 g | 240 kg |
| 06 | BER-03, 10.000 peixes de 20 g para o Viveiro 03 | 200 kg; ficam 9.500 vivos na origem |
| 07 | TIL-02, 70 kg de ração 32% PB | saldo da ração: 1.560 → 1.490 kg |
| 08 | TIL-02, 10.200 g ÷ 30 peixes | 340 g; 2.669 kg de biomassa; conversão de 1,34 (L8); 80 kg/dia |
| 09 | TIL-02, 25 peixes | 7.825 vivos; 2,2% acumulado |
| 10 | Viveiro 02, oxigênio 3,8 mg/L | Alerta crítico |
| 11 | Probiótico: entrada de 40 kg, saída de 5 kg | 35 kg na Sala de Insumos |
| 12 | 2.000 kg × R$ 3,95 + R$ 300,00 | R$ 8.200,00; saldo da ração: 1.490 → 3.490 kg |
| 13 | Energia R$ 1.850,00 e ração R$ 8.200,00 | Ambas pagas |
| 14 | TIL-01, 3.400 kg × R$ 9,50 | R$ 32.300,00 a receber |
| Entre 14 e 15 | TIL-01, 4.760 kg × R$ 9,50, mesmo cliente, fora da gravação | R$ 45.220,00; total de R$ 77.520,00, dentro do limite |
| 15 | Parcial de 4.000 peixes; total de 5.600 peixes | 3.400 kg + 4.760 kg = 8.160 kg; TIL-01 Finalizado |
| 17 | Viveiro 02, oxigênio 5,9 mg/L | Alerta resolvido |

## Alternativa para gráficos mais cheios

A API tem um seeder de demonstração com 12 meses de uma piscicultura fictícia de tilápia (`Database\Seeders\Demo\DemoFarmSeeder`). Ele serve para imagens de apoio de relatórios com muitos lotes, em banco descartável. Não misture com a Fazenda Modelo Piuba no mesmo vídeo: nomes, lotes e valores são outros.
