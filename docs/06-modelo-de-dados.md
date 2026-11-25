# 06 — Modelo de dados (v2: partidas dobradas)

> **Status: ✅ aprovado (D41, 2026-11-25).** Substitui a v1 (tabela única com `kind`) por causa da **D36**.
> Incorpora D37 (salário antecipado), D38 (centavo, arquivo, exclusão lógica), D39 (caixa do pai) e D40 (envelopes).
> Convenções: `uuid` · dinheiro em `*_cents bigint` · datas de negócio em `date` · carimbos em `timestamptz` · **`owner_id` em toda tabela de negócio** (isolamento por usuário; RLS na V2).

## 1. Ideia central

Todo acontecimento financeiro é um **evento** (`entry`) formado por **lançamentos** (`posting`) em **contas internas** (`ledger_account`). **A soma dos lançamentos de um evento é sempre zero.** O banco recusa qualquer evento que não feche.

- O **saldo de qualquer coisa** é a soma dos seus lançamentos: conta bancária, dívida do cartão, caixa do pai, acerto com o Renan, gasto numa categoria.
- **Convenção de sinal:** `+` aumenta o que você tem ou gasta (ativos, despesas). `−` aumenta o que você deve ou recebe (dívidas, dinheiro de terceiros, receitas).
- **A usuária nunca vê isso.** A interface fala em "gastei", "recebi", "transferi", e o sistema gera os lançamentos.

## 2. Plano de contas internas (`ledger_account`)

| Grupo (`kind`) | Subtipo | Exemplos | Saldo significa |
|---|---|---|---|
| `asset` | `bank` | Bradesco, Nubank | Dinheiro na conta |
| `asset` | `investment` | Caixinha Turbo | Valor investido + rendimentos |
| `asset` | `cash` | Carteira (se um dia existir) | Dinheiro em espécie |
| `liability` | `credit_card` | Cartão Bradesco, Cartão Nubank | Quanto você deve ao cartão |
| `liability` | `third_party_cash` | **Caixa do pai** | Dinheiro do pai em suas mãos |
| `asset/liability` | `person_balance` | **Acerto com Renan** | `+` ele te deve · `−` você deve a ele |
| `income` | `category` | Receitas › Salário, Ajuda familiar, Rendimentos | Quanto entrou |
| `expense` | `category` | Moradia › Água, Alimentação › Mercado… | Quanto você gastou (só a sua parte) |
| `equity` | `opening` | Saldos iniciais | Ponto de partida |

**As categorias são contas internas** dos grupos `income` e `expense`, com `parent_id` para os 2 níveis e `is_essential` na subcategoria (D7).

```
ledger_account
  id, owner_id, kind, subtype, name, parent_id, is_essential,
  person_id (person_balance / third_party_cash), archived, sort
```

**Detalhes por tipo (tabelas 1:1):**
- `bank_account_detail`: `ledger_account_id, institution, holds_third_party`
- `card_detail`: `ledger_account_id, payment_account_id, due_day, closing_offset, closing_offset_unit (business_days|calendar_days), due_adjustment, planned_payment_rule (on_due|on_payday|fixed_day), planned_payment_day, credit_limit_cents`

## 3. Eventos e lançamentos

```
entry
  id, owner_id,
  date               -- data em que o evento aconteceu (compra, pagamento, entrada)
  cycle_id           -- ciclo atribuído; normalmente o ciclo de `date`,
                     -- exceto salário antecipado (D37) → ciclo que começa no dia 10
  kind               -- purchase | income | transfer | card_payment | refund |
                     -- third_party_in | third_party_out | surplus_release |
                     -- settlement | investment_yield | opening_balance | adjustment
  description, notes,
  status             -- planned | confirmed | discarded   (em atraso = derivado)
  source             -- manual | import | generated
  recurrence_id, installment_plan_id, installment_number,
  refund_of_entry_id,
  created_at, updated_at, deleted_at, deleted_reason   -- exclusão lógica (D38)

posting
  id, entry_id, ledger_account_id,
  amount_cents       -- com sinal; Σ por entry = 0
  invoice_id         -- obrigatório quando a conta é um cartão
  settle_mode        -- item | cycle  (só em person_balance, D9)
  settled_by_entry_id  -- acerto que quitou este item (modo item)
```

**Garantias no banco:**
- Trigger de restrição **adiada** (verificada no commit): Σ `amount_cents` por `entry` = 0.
- `posting` em conta de cartão exige `invoice_id`.
- `entry.cycle_id` de ciclo **fechado**: só `description` e `notes` mudam, e a reclassificação de categoria troca a conta do lançamento de despesa sem mudar o valor (D15). Qualquer outra mudança é bloqueada por trigger.
- Estorno: Σ estornada por `refund_of_entry_id` ≤ valor original (D16).

## 4. Os seus casos reais em lançamentos

| Evento | `kind` | Lançamentos (Σ = 0) |
|---|---|---|
| Salário R$ X no Bradesco | `income` | Bradesco **+X** · Receita›Salário **−X** |
| Envelope: Bradesco → Nubank R$ 500 | `transfer` | Nubank **+500** · Bradesco **−500** |
| Mercado R$ 45 no débito Nubank | `purchase` | Alimentação›Mercado **+45** · Nubank **−45** |
| Compra R$ 300 no cartão Bradesco | `purchase` | Categoria **+300** · Cartão Bradesco **−300** (fatura de 15/12) |
| Parcela 3/10 de R$ 100 | `purchase` (gerado) | Categoria **+100** · Cartão Bradesco **−100** (fatura do mês) · *data = mês da fatura (D37)* |
| Pix da fatura do Bradesco | `card_payment` | Cartão Bradesco **+980** · Bradesco **−980** |
| Pai manda R$ 1.700 | `third_party_in` | Nubank **+1.700** · Receita›Ajuda familiar **−486,34** · Caixa do pai **−1.213,66** |
| Paga o convênio dele | `third_party_out` | Caixa do pai **+1.170,28** · Nubank **−1.170,28** |
| Sobra no fim do dia (D39) | `surplus_release` | Caixa do pai **+43,38** · Receita›Ajuda familiar **−43,38** |
| Água R$ 82 dividida (você paga) | `purchase` | Moradia›Água **+41** · Acerto Renan **+41** *(item)* · Nubank **−82** |
| Renan devolve R$ 41 | `settlement` | Nubank **+41** · Acerto Renan **−41** |
| Aluguel (Renan paga tudo; sua metade) | `purchase` | Moradia›Aluguel **+743** · Acerto Renan **−743** *(item)* |
| Você transfere R$ 743 ao Renan | `settlement` | Acerto Renan **+743** · Bradesco **−743** |
| Parcela compartilhada no cartão do Renan (R$ 100) | `purchase` | Categoria **+50** · Acerto Renan **−50** *(ciclo)* |
| Estorno de R$ 300 no cartão | `refund` | Cartão Bradesco **+300** · Categoria **−300** |
| Aporte na Caixinha | `transfer` | Caixinha **+200** · Nubank **−200** |
| Rendimento identificado (snapshot) | `investment_yield` | Caixinha **+3,12** · Receita›Rendimentos **−3,12** |

**Arredondamento (D38):** R$ 82,01 → você **+41,01** · Renan **+41,00**.

## 5. Estruturas de apoio

| Tabela | Campos principais | Regra |
|---|---|---|
| `person` | `name, kind (self/family/other), user_id (V2)` | D5 |
| `invoice` | `card_account_id, reference_month, closing_date_est, closing_date_actual, due_date, planned_payment_date, status` | D18, D19, D23 |
| `cycle` | `start_date, end_date, status (open/closed), closed_at` | D6, D15 |
| `recurrence` | `entry_template (jsonb: kind + lançamentos-modelo com proporções), amount_mode (fixed/variable), amount_cents, frequency, day, weekday, business_day_rule (previous/next/none), is_salary, starts_on, ends_on, max_occurrences` | D20, D37 |
| `installment_plan` | `description, purchase_date, total_cents, installments, card_account_id ou paid_by_person_id, split_template, cancelled_from_number` | D10, D16 |
| `envelope` | `name, account_id (Nubank), started_cycle_id` + `envelope_category (envelope_id, category_account_id)` + `envelope_amount (envelope_id, effective_from_cycle_id, amount_cents)` | D40 |
| `import_batch` | `source_account_id, format, file_hash (único por dono), imported_at, summary` | D14, D38 |
| `import_line` | `batch_id, external_id / line_hash (único por origem), date, amount_cents, raw_description, status (new/matched/review/ignored), entry_id, match_reason` | D14 |
| `categorization_rule` | `pattern, match_field, target (categoria ou tipo sugerido), priority, active` | D14 |
| `balance_snapshot` | `account_id, date, balance_cents, source` | D3, D14 |
| `holiday` | `date, name, scope (national/extra), owner_id (nulo para nacionais)` | D18 |
| `audit_log` | `entity, entity_id, action, before, after, at, reason` | D15 |
| Better Auth | `user, session, account, verification, two_factor` | D31, D34, D35 |

## 6. Como os números saem do modelo

| Número | Cálculo |
|---|---|
| Saldo de uma conta | Σ lançamentos confirmados da conta até hoje |
| Fatura | Σ lançamentos do cartão com aquele `invoice_id` |
| Caixa do pai | −Σ lançamentos em "Caixa do pai" |
| Acerto com o Renan | Σ lançamentos em "Acerto Renan": item a item = lançamentos sem `settled_by_entry_id`; ciclo = Σ dos lançamentos do ciclo com `settle_mode = cycle` |
| Gasto por categoria (para onde vai) | Σ lançamentos de despesa por `cycle_id` (já é **só a sua parte**) |
| Envelope (D40) | Σ `envelope_amount` dos ciclos desde o início − Σ despesas das categorias vinculadas → **acumula** |
| Projeção | Saldos confirmados + lançamentos `planned` por ciclo |
| Livre para gastar | RN-11 (bancos − envelopes − caixa do pai − previstos e em atraso até o fim do ciclo; salário antecipado fora, D37) |
| Rentabilidade da Caixinha | Σ lançamentos `investment_yield` (ou saldo − aportes líquidos) |

## 7. Detalhes confirmados (D41) ✅
- **Janela de conciliação:** ±3 dias para lançamentos manuais, ±5 dias para previstos de recorrências, sempre com o mesmo valor e a mesma conta.
- **Rendimento da Caixinha:** registrado como receita "Rendimentos" ao informar ou importar o saldo real. Isso faz o rendimento aparecer nos relatórios de receita, **separado do salário**.
- **Liberação da sobra** às 0h (America/Sao_Paulo) por rotina agendada, ou calculada na abertura do app quando a rotina não tiver rodado.
