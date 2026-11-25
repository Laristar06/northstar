# 03 — Regras de negócio

> Estas são as regras que garantem que os números batem. Toda regra tem origem em uma decisão aprovada (D#).
> Cada regra deve virar **testes automatizados** no módulo de domínio antes da interface correspondente.

## RN-01 Princípios contábeis

1. **A despesa é sua parte, não o valor pago.** Uma despesa compartilhada registra o total e o rateio, mas relatórios, envelopes e custo de vida usam **só a sua parte** (D5).
2. **Tipos de operação não são categorias.** Transferência, pagamento de fatura, aporte, resgate, repasse de terceiro e acerto **nunca** aparecem como receita ou despesa (D7).
3. **Cada evento econômico é contado uma única vez.** Toda regra de importação, conciliação e recorrência existe para garantir isso.
4. **O valor real substitui o previsto.** Um previsto e o seu confirmado nunca coexistem (D20).

## RN-02 Duas datas (D17)

| Data | Define | Usada em |
|---|---|---|
| **Competência** | Em qual ciclo a despesa "aconteceu" | Categorias, relatórios, comparações, custo de vida, envelopes |
| **Caixa** | Quando o dinheiro sai ou entra de fato | Saldos, Livre para gastar, projeção, fluxo de caixa |

- **Compra à vista em conta:** competência = caixa = data da compra.
- **Compra no cartão:** competência = data da compra. Caixa = data planejada de pagamento da fatura em que a compra cai.
- **Parcela:** competência = mês da fatura em que a parcela é cobrada. Caixa = pagamento planejado dessa fatura.
- **Salário antecipado** (dia 8 ou 9): caixa na data real; competência no ciclo que começa no dia 10 ✅ D37 (e fica fora do Livre para gastar do ciclo que termina).

## RN-03 Ciclos (D6, D15)

- O ciclo vai do **dia 10 ao dia 9** e é identificado pelo mês de início (ex.: "Ciclo nov/26" = 10/11 a 09/12).
- **Fechar um ciclo** congela valores, datas e exclusões. Categoria e descrição continuam editáveis.
- **Quando fechar (D45):** o fechamento é manual e pode ser feito a qualquer momento depois do fim do ciclo; o app lembra a partir do dia 10 e sugere até o dia 20. Ciclos abertos não afetam o Livre para gastar nem a projeção. Ciclos novos podem coexistir com o anterior aberto.
- **Reabrir** exige uma ação explícita, gera um registro de auditoria e dispara um backup (D29).
- Lançamentos novos com competência num ciclo fechado só entram com o ciclo reaberto. **Exceção:** estornos entram no ciclo em que acontecem (RN-08).

## RN-04 Calendário e dias úteis (D18)

- Dia útil = segunda a sexta, exceto feriados nacionais e feriados extras cadastrados.
- **Salário:** se o dia previsto não for útil, ele entra no **dia útil anterior**.
- **Fechamento da fatura:** vencimento − N dias (úteis ou corridos, configurável por cartão). Bradesco: **7 dias úteis**.
- **Vencimento:** se cair em dia não útil, vai para o **dia útil seguinte** (⏳ confirmar por banco com as faturas reais na Fase 4, D48).
- **A fatura importada sempre prevalece** sobre as datas estimadas. As compras são realocadas, se necessário.
- Perto do fechamento, o sistema escolhe a fatura mais provável **sem aviso** (D19).

## RN-05 Cartão de crédito e faturas (D2, D18, D22, D23)

- Uma compra cai na fatura cujo fechamento seja **igual ou posterior** à data da compra (a regra exata de "no dia do fechamento" será validada com faturas reais na Fase 4 ⏳, D48).
- **O pagamento da fatura é uma transferência** da conta para o cartão (T2). Não é despesa.
- **Nubank:** Bradesco → saldo do Nubank (transferência, T1) → fatura do Nubank (T2).
- **A data planejada de pagamento** pode ser diferente do vencimento. Bradesco: **no dia do salário**. A projeção usa a data planejada.
- **MVP:** só pagamento integral. Pagamento parcial, mínimo e rotativo ficam fora (D2), mas o modelo não deve impedi-los.
- Crédito maior que a fatura vira saldo credor, que passa para a fatura seguinte.

## RN-06 Transferências entre contas próprias (D21)

- Uma transferência é **uma única movimentação**, com origem e destino.
- **Na importação,** a saída numa conta e a entrada na outra (mesmo valor, datas próximas) são casadas na mesma transferência. Casos ambíguos vão para a revisão.
- Aporte e resgate na Caixinha Turbo são transferências.

## RN-07 Recorrências, previstas e confirmadas (D20)

1. Geram previstos até o **horizonte** = fim da última parcela ativa, com mínimo de 3 ciclos. **Todas** as recorrências vão até o mesmo horizonte.
2. **Variáveis:** o valor previsto é a média dos 3 últimos reais, exibido como "~R$ X". Sem histórico, usa o valor informado.
3. **Confirmação:** pela importação (casamento) ou manual. O valor real substitui o previsto.
4. **Em atraso:** um previsto vencido sem confirmação **continua descontando** do Livre para gastar.
5. **Diferença acima de 20%** entre previsto e real vai para a revisão.
6. **Alterar uma recorrência** afeta só os previstos futuros. **Encerrar** apaga os previstos futuros.
7. **Recorrências semanais** (Meta) seguem o mesmo ciclo de vida. Uma semana sem campanha é **descartada** (D24).

## RN-08 Estornos e reembolsos (D16)

1. **O estorno é uma movimentação própria,** vinculada à compra original, que **reduz a despesa** na mesma categoria. Não é receita.
2. Ele entra **no ciclo em que acontece**. Os ciclos fechados não mudam. A categoria pode ficar negativa no ciclo, com a indicação do estorno.
3. **Estorno parcial:** a soma dos estornos é limitada ao valor da compra.
4. **Compra parcelada:** as parcelas futuras não cobradas são canceladas. As já cobradas voltam como crédito na fatura em que o banco lançar.
5. **No cartão,** o crédito entra na fatura em que o banco lançar.
6. **Compra compartilhada:** o estorno também é dividido, e a parte do Renan ajusta o acerto do ciclo em que acontece.
7. **Reembolso de terceiro** (ex.: convênio): mesmo tratamento do estorno. **A devolução da metade pelo Renan é acerto,** não reembolso.
8. **Na importação,** o estorno é sugerido e **vinculado manualmente** na revisão.

## RN-09 Caixa do pai (D1, D24, **D39**)

- **Entrada do pai:** a parte do seu convênio (R$ 486,34) vira **receita "Ajuda familiar"** na entrada. O restante entra no **caixa do pai** (conta interna de dinheiro de terceiro, D36).
- **As obrigações do pai não são previstas** (D39). O convênio dele e a Meta só existem quando acontecem: ele transfere e você paga, sempre no mesmo dia. Os pagamentos saem do caixa do pai e **não são despesa sua**.
- **Sobra:** o saldo que resta no caixa **no fim do dia** da transferência vira receita "Ajuda familiar" **automaticamente**. O botão **"liberar sobra agora"** antecipa a liberação.
- **Seu convênio é previsto** como despesa (R$ 486,34, dia 10). **A ajuda do pai para ele não é prevista** (conservador). Até ela chegar, o Livre para gastar fica menor.
- **Você nunca adianta dinheiro** ao pai. Não existe "pai te deve" nem alerta de cobrança (aceito na D39).
- **Juros por atraso** do convênio dele são dele: pagos do caixa do pai.
- **Risco aceito:** se um dia o pagamento não for feito no mesmo dia da transferência, a liberação no fim do dia trataria como sobra um dinheiro ainda devido. Nesse caso, a correção é manual: um lançamento de ajuste devolve o valor ao caixa.

## RN-10 Despesas compartilhadas e acerto com o Renan (D5, D8, D9, D10)

- **Divisão padrão: 50%.** Fica armazenada como percentual por movimentação ✅ D48.
- **Item a item:** aluguel (ele paga, você transfere R$ 743), água e energia (você paga, ele devolve a metade). Cada devolução quita aquele item.
- **Compensação no fim do ciclo:** pets, compras da casa e parcelas compartilhadas. O sistema soma quem pagou o quê no ciclo e calcula um **valor líquido único**.
- **Compra no cartão do Renan:** você registra uma vez (total, parcelas, 1ª parcela). Para cada parcela, o sistema gera a despesa da sua metade e **o valor que você deve ao Renan**. Nenhuma conta sua é afetada até o acerto.
- **Compra compartilhada no seu cartão:** a sua metade é despesa sua, e a outra metade é **valor que o Renan te deve**.
- **Alimentação não é compartilhada:** cada um paga a sua. É só uma despesa sua, com envelope.
- O que o Renan te deve **só entra no Livre para gastar depois de pago** (D12).

## RN-11 Livre para gastar (D12)

```
Livre para gastar (até o dia 10) =
    saldo real das contas correntes (Bradesco + Nubank)
  − restante dos envelopes no ciclo
  − saldo do caixa do pai (em trânsito)
  − compromissos previstos e em atraso com caixa até o fim do ciclo
```
- **A Caixinha Turbo não entra.**
- **Valores a receber não entram** até serem recebidos.
- **Exibido junto:** saldo previsto no fim do ciclo e **comprometido para o próximo ciclo e os seguintes** (D17).

## RN-12 Envelopes (D40)

- Um envelope tem um valor por ciclo **com vigência** (pode aumentar no futuro sem alterar o histórico), uma conta de referência (Nubank) e as categorias vinculadas (ex.: Alimentação > Mercado, Restaurante, Delivery).
- **A sobra acumula:** restante = Σ valores dos ciclos desde o início − Σ despesas (sua parte) das categorias vinculadas. Ex.: R$ 80 que sobraram + R$ 500 = R$ 580.
- **Proteção, se o envelope acabar:** o gasto continua na categoria, o envelope fica negativo (coral) e o excedente sai do Livre para gastar.
- A transferência Bradesco → Nubank de R$ 500 é uma transferência (RN-06), **não** consumo do envelope.

## RN-13 Importação e duplicidade (D14)

1. **Arquivo:** o hash do conteúdo impede reimportar o mesmo arquivo.
2. **Linha:** o identificador do banco (FITID, no OFX) ou o hash de data + valor + descrição + posição evita duplicar linhas em arquivos com períodos sobrepostos.
3. **Ordem de conciliação de cada linha:**
   (a) outra ponta de transferência → (b) Pix de pagamento de fatura → (c) previsto de recorrência → (d) lançamento manual → (e) lançamento novo.
4. **Critério de casamento:** mesmo valor, mesma conta e data dentro de uma janela de tolerância ✅ D41: **±3 dias** (manuais) e **±5 dias** (previstos de recorrência).
5. **Casou:** os dados oficiais do banco (data e valor) prevalecem, mas a sua categoria e a sua descrição são mantidas.
6. **Ambíguo** (mais de um candidato) ou **diferença acima de 20%** em relação ao previsto: vai para a **fila de revisão**. Nada é decidido no escuro.

## RN-14 Caixinha Turbo e reserva (D3, D4)

- **Rentabilidade** = saldo real informado ou importado − (aportes − resgates) acumulados.
- **Custo essencial mensal** = média das despesas essenciais (sua parte) dos últimos ciclos fechados, sinalizada como "estimativa" enquanto houver menos de 3 ciclos.
- **Meta sugerida** = N meses × custo essencial. **Progresso** = saldo da Caixinha ÷ custo essencial, em meses. ✅ D48: **N = 6** no início, ajustável.

## RN-15 Alterações e exclusões (D15)

- Em ciclo aberto, tudo pode ser editado. Excluir um lançamento conciliado devolve a linha importada para a revisão ✅ D48.
- Em ciclo fechado, só categoria e descrição. O resto exige reabrir (RN-03).
- Toda alteração de valor, data ou exclusão fica registrada na auditoria, com o antes e o depois.

## Cenários de teste essenciais (amostra)

| # | Cenário | Resultado esperado |
|---|---|---|
| T1 | Compra de R$ 300 no Bradesco em 20/11 | Competência no ciclo nov. Caixa em 10/12 (pagamento no dia do salário). Aparece no comprometido para o próximo ciclo |
| T2 | Compra no Bradesco depois do fechamento (04/12) | Cai na fatura de 15/01, com caixa em 08/01 ou 10/01 conforme o dia útil |
| T3 | Importa os extratos do Bradesco e do Nubank com a transferência de R$ 500 | Uma única transferência, sem receita nem despesa |
| T4 | Importa o Pix de pagamento da fatura do Bradesco | Pagamento de fatura (T2). Despesas contadas só nas compras |
| T5 | Pai manda R$ 1.700 em 08/12, e no mesmo dia você paga o convênio dele (R$ 1.170,28) e o seu (R$ 486,34) | R$ 486,34 de receita na entrada. R$ 43,38 viram receita à 0h de 09/12 (ou na hora, pelo botão). Nenhuma despesa sua além do seu convênio |
| T5b | Dia 10 sem transferência do pai | O seu convênio previsto (R$ 486,34) desconta do Livre para gastar até a ajuda chegar |
| T6 | Compra de 10× R$ 100 compartilhada no cartão do Renan | Por parcela: despesa de R$ 50 e R$ 50 devidos ao Renan no ciclo. Projeção até a 10ª |
| T7 | Estorno total de um parcelado depois da 3ª parcela | Parcelas de 4 a 10 canceladas. R$ 300 de crédito no ciclo do estorno |
| T8 | Previsto de energia ~R$ 145 e real de R$ 190 | O real substitui o previsto. A diferença de 31% é sinalizada na revisão |
| T9 | Dia 10 cai num sábado | Salário na sexta (09), na competência do ciclo do dia 10 |
| T10 | Lançamento manual de R$ 45 seguido de importação com a mesma compra | Uma movimentação só, com a categoria manual mantida |
