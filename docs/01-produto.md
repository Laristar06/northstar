# 01 — Produto: visão, propósito e escopo

> Fonte das decisões: [00-registro-descoberta.md](00-registro-descoberta.md) (D1–D35).
> Legenda: ✅ confirmado/aprovado · 💡 sugestão ainda não aprovada · ⏳ pendente.

## 1. Visão geral

**Northstar** é um sistema pessoal de gestão financeira. O nome e o símbolo, uma estrela-guia de quatro pontas, representam orientação e clareza nas decisões financeiras.

O Northstar não é um CRUD de receitas e despesas. Ele foi desenhado para responder, com números confiáveis, a três perguntas:

1. **Quanto posso gastar livremente até o próximo salário?** (Livre para gastar, D11/D12)
2. **Como vai ser o próximo ciclo e os seguintes?** (projeção até o fim das parcelas, D20)
3. **Para onde vai o meu dinheiro?** (categorias por competência, D7/D17)

## 2. Propósito e objetivos ✅

| Objetivo | Como o Northstar atende |
|---|---|
| **Montar uma reserva de emergência** | A reserva fica na Caixinha Turbo. O sistema sugere a meta com base no custo essencial real e mostra o progresso em **meses de reserva** (D4). |
| **Entender para onde vai o dinheiro** | Categorias em dois níveis com marcação de essencial (D7). A despesa registrada é sempre a **sua parte** (D5). Relatórios por competência (D17). |

## 3. Problemas que o sistema resolve ✅

| Dor relatada | Causa | Resposta do Northstar |
|---|---|---|
| **"Dá trabalho digitar tudo"** | A atualização era manual e mensal, numa planilha | Importação de extratos e faturas com conciliação e regras de categorização (D14). O lançamento manual fica restrito a envelopes e gastos maiores. |
| **"Não consigo prever o mês seguinte"** | Faltava registrar recorrências, parcelas, faturas e o dinheiro de terceiros | Previstos e confirmados, projeção por ciclo, fechamento das faturas por dias úteis, caixa do pai e acertos com o Renan (D10, D17–D20, D24). |
| A planilha era "simples e confusa" | Movimentações que não são gasto se misturavam com despesas | Transferências, faturas, aportes, repasses e acertos são **tipos de operação**, não categorias (D7, D21, D22). |

## 4. Contexto de uso ✅

- **Usuária única no MVP.** O Renan (marido) existe como *pessoa*. O login dele vem na V2 (D5).
- **Uso no computador e no celular,** com consultas e registros ao longo do mês e um fechamento em torno do dia 10.
- **Período financeiro:** ciclo fixo do **dia 10 ao dia 9** (D6).

### Mapa financeiro real (base da modelagem)

- **Renda:** salário fixo líquido, todo dia 10, no Bradesco. Se o dia 10 não for dia útil, o salário entra no dia útil anterior.
- **Bradesco:** conta central e cartão preferencial, onde estão as parcelas. Fatura fecha 7 dias úteis antes e vence no dia 15. É **paga via Pix no dia do salário** (D18, D23).
- **Nubank:** saldo único com envelopes mentais (Alimentação R$ 500, Transporte ~R$ 60), mais o dinheiro do pai e a Caixinha Turbo. O cartão vence no dia 16, com regra de fechamento ⏳ (tirada das faturas reais na Fase 4, D48).
- **Pai:** transfere todo mês o dinheiro para o seu convênio (R$ 486,34), o convênio dele (R$ 1.170,28) e as campanhas Meta (~R$ 300 por semana). A sobra fica com você (D1, D24).
- **Renan:** aluguel, água, energia, pets, compras da casa e parcelas compartilhadas são divididos meio a meio. A alimentação é separada, cada um paga a sua (D8, D9, D10).

## 5. Funcionalidades priorizadas

### MVP ✅
1. Contas (Bradesco, Nubank, Caixinha Turbo) e cartões com regra de fechamento, vencimento e pagamento planejado.
2. Lançamentos: receita, despesa, transferência, compra no cartão (à vista e parcelada), pagamento de fatura, estorno.
3. Categorias em dois níveis com marcação de essencial.
4. Ciclo de 10 a 9, calendário de dias úteis e feriados, duas datas por movimentação (competência e caixa).
5. Recorrências (previstas → confirmadas) e projeção até o fim da última parcela.
6. Envelopes (Alimentação, Transporte).
7. Tela Início com **Livre para gastar** e as outras seis informações.
8. Importação OFX e CSV com conciliação, fila de revisão e regras de categorização.
9. Pessoas: **caixa do pai** e **acertos com o Renan** (item a item e compensação no ciclo), incluindo compras parceladas compartilhadas.
10. Fechamento do ciclo com trava parcial e reabertura registrada.
11. Caixinha Turbo: aportes, resgates e rentabilidade. Reserva com meta sugerida.
12. Relatórios: gastos por categoria, comparação entre ciclos, filtro por mês do calendário, evolução do patrimônio.
13. Login com e-mail, senha e 2FA. Backup semanal.

### Fora do MVP ✅ (D2, D5, D25, D30)
Pagamento parcial de fatura · login do Renan (**V2, lembrete registrado**) · tema claro · Open Finance · anexos de comprovantes · orçamento por categoria · metas além da reserva · indicadores além de "meses de reserva" · importação de PDF (salvo se o Bradesco exigir) · notificações push.
