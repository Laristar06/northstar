# 08 — Escopo do MVP, roadmap e riscos

## 1. Definição de "MVP pronto"
O MVP está pronto quando a usuária consegue **fazer um ciclo completo (do dia 10 ao dia 9) só com o Northstar** e os números baterem com os bancos:
- o saldo de cada conta confere com o banco depois da importação;
- o Livre para gastar e a projeção refletem o salário, as faturas, as parcelas, as recorrências, o caixa do pai e os acertos com o Renan;
- nenhuma transferência, pagamento de fatura ou repasse aparece como receita ou despesa;
- os testes de domínio (RN-01 a RN-15, cenários T1 a T10) passam;
- a auditoria de segurança foi concluída sem achados críticos em aberto;
- o backup semanal está rodando e a restauração foi testada.

## 2. Roadmap de desenvolvimento ✅ D48

Ordem das etapas do briefing: 1–8 ✅ (D1–D48) → **9. Implementação** (aguarda o sinal verde) → 10. Testes → 11. Evolução.

### Implementação (etapa 9) em fases

| Fase | Entregas | Marco |
|---|---|---|
| **0. Fundação** | Repositório, pnpm com quarentena (D33), Next.js, Neon, Drizzle, migrações, Better Auth + 2FA + códigos de recuperação, cabeçalhos de segurança, backup semanal, CI de testes | 🔒 **Auditoria de segurança nº 1** (autenticação) |
| **1. Núcleo contábil** | Domínio de dinheiro, datas, ciclos e calendário · contas, cartões, faturas, categorias · lançamentos (receita, despesa, transferência, compra à vista e parcelada, pagamento de fatura, estorno) · rateio | Testes de RN-01 a RN-06 e RN-08 |
| **2. Previsão** | Recorrências, previstos e confirmados · projeção até o horizonte · envelopes · **Início** com Livre para gastar | Testes de RN-07, RN-11 e RN-12 |
| **3. Pessoas** | Caixa do pai · acertos com o Renan (item a item e compensação) · compras compartilhadas no cartão de terceiro | Testes de RN-09 e RN-10 |
| **4. Importação** | Parsers OFX e CSV (Nubank conta e cartão, Bradesco conta e cartão) · deduplicação · conciliação · fila de revisão · regras de categorização | Testes de RN-13 com arquivos reais anonimizados |
| **5. Fechamento e análise** | Fechar e reabrir ciclo, auditoria · snapshots · Caixinha e rentabilidade · reserva e custo essencial · relatórios | Testes de RN-03, RN-14 e RN-15 |
| **6. Acabamento e publicação** | PWA, acessibilidade (WCAG AA), estados vazios com constelação, desempenho no celular, teste de restauração | 🔒 **Auditoria de segurança nº 2** → **publicação na Vercel** |

**Por que Pessoas vem antes de Importação:** os extratos reais já trazem o dinheiro do pai e os acertos com o Renan. Importar sem essas regras gera números errados logo no primeiro uso.

**Uso real:** a partir do fim da Fase 4. Antes disso, só com dados de teste.

### Depois do MVP
1. 🔔 **V2: usuário do Renan** (*lembrete pedido pela usuária*): login, espaço privado, espaço "Casa", RLS e 🔒 **auditoria de segurança nº 3**.
2. **Backlog** (por valor percebido no uso): orçamento por categoria · metas adicionais · anexos de comprovantes · indicadores de saúde financeira · importação de PDF · notificações push · tema claro · pagamento parcial de fatura · Open Finance.

## 3. Riscos e pontos de atenção

| # | Risco | Impacto | Mitigação |
|---|---|---|---|
| R1 | **Formato de exportação da fatura do Bradesco** pode ser só PDF | Alto: é onde estão as parcelas | Arquivos reais entregues durante as Fases 1–3, fora do repositório; testes com cópias anonimizadas (D48). Se for só PDF, decidir entre um parser específico e o registro manual das parcelas |
| R2 | **Dupla contagem** (transferências, faturas, lançamento manual + importação, previsto + real) | Alto: números errados destroem a confiança | RN-01, RN-06, RN-13 · testes T3, T4, T10 · fila de revisão em vez de decisão automática |
| R3 | **Datas de fechamento e feriados locais** | Médio: compra na fatura errada | Regra por cartão, a fatura importada prevalece, feriados extras manuais |
| R4 | **Esquecer lançamentos manuais** entre importações | Médio: envelopes otimistas | Importação rápida e repetível (pode ser semanal) |
| R5 | **Perda de dados** (restauração do Neon de só 6 h) | Alto | Backup semanal criptografado no GitHub privado (D42) + cópia antes de operações arriscadas + restauração testada |
| R13 | **Perda da chave de criptografia do backup** | Alto | Chave em gerenciador de senhas + cópia offline; teste de restauração usando a chave guardada (não a da máquina) |
| R6 | **Ataque à cadeia de suprimentos** | Alto | D33 (quarentena de 7 dias), lockfile, scripts bloqueados, poucas dependências |
| R7 | **Vazamento de credenciais** (login por senha) | Alto | 2FA, limite de tentativas, hash forte, auditorias (D32) |
| R8 | **Mudança nas condições dos planos gratuitos** (Neon, Vercel) | Médio | Postgres e Drizzle portáveis · backup próprio · revisão periódica |
| R9 | **Escopo crescer antes do uso real** | Médio | Backlog só depois do MVP. Cada item novo passa pela pergunta "qual dor resolve?" |
| R10 | **Pouco histórico** para o custo essencial e a meta da reserva | Baixo | Sinalizar "estimativa". Opção de importar meses anteriores |
| R11 | **Cold start do Neon** (~1 s) na primeira abertura | Baixo | Aceito (D29). Mostrar a ✦ de carregamento |
| R12 | **Regras do caixa do pai** em casos-limite (sobra já liberada + obrigação nova) | Médio | ✅ Resolvido pela D39 (obrigações do pai não são previstas; sobra liberada no fim do dia) + testes T5/T5b |

## 4. Pendências abertas ⏳
1. Regra de fechamento da fatura do **Nubank**: tirar das faturas reais na Fase 4 (D48).
2. **Formatos reais** de exportação das 4 fontes. Prioridade: a fatura do cartão Bradesco.
3. Ajuste do vencimento em dia não útil **por banco**: tirar das faturas reais na Fase 4 (D48).
4. ~~Salário antecipado~~ ✅ D37.
5. ~~Política do caixa do pai~~ ✅ D39.
6. ~~N meses da reserva~~ ✅ D48: começa em 6, ajustável.
7. ~~Janela de conciliação~~ ✅ D41 (±3 / ±5 dias).
8. ~~Destino do backup~~ ✅ D42: repositório privado no GitHub, separado do código.
9. Valores de **salário** e **energia**: informados na configuração inicial (D48).
10. ~~Itens 💡 dos documentos 02 a 07~~ ✅ resolvidos até a D48.
