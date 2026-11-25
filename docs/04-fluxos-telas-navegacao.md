# 04 — Fluxos, telas e navegação

> Navegação aprovada na D13; telas e fluxos aprovados nas D45–D47 (etapa 7 concluída).

## 1. Navegação (D13) ✅

**Celular:** barra inferior
```
Início · Movimentações · ✦ (novo lançamento) · Planejamento · Mais
                                                   └ Contas · Pessoas · Relatórios · Configurações
```
**Computador:** barra lateral com as 7 seções e atalhos **N** (novo lançamento) e **/** (busca) ✅ D46.

**Seletor de ciclo global** no topo: "Ciclo 10/11 → 09/12". Ele vale para Início, Movimentações, Planejamento e Relatórios.

## 2. Telas

### Início (D11, D12, D17, D24)
Hierarquia:
0. Card **"Começar o ciclo"** (só a partir do dia do salário, enquanto houver previstos do dia pendentes) e lembrete **"Fechar ciclo anterior"** (do dia 10 até o fechamento) — D45.
1. **Livre para gastar até 10/12** (número principal, em serifada) + barra de progresso do ciclo.
2. Saldo previsto no fim do ciclo · comprometido para o próximo ciclo.
3. Envelopes (Alimentação, Transporte), com restante e cor de sinal.
4. Próximos vencimentos: faturas, aluguel, água, seu convênio. O alerta "caixa do pai sem saldo · cobrar" da prévia **foi removido** (D39).
5. Acerto com o Renan · reserva em meses.

Protótipo aprovado (D47; telas da etapa 7 na mesma prévia): [Prévia visual](https://claude.ai/artifact/QJRAZHCEztkT7PUJhffzTT).

### Movimentações
- Lista agrupada por dia, com busca e filtros (conta, cartão, categoria, pessoa, tipo, status).
- Abas ✅ D46: **Todas** · **Previstas** · **Revisão** (com contador, repetido como ponto no ícone de Movimentações da barra inferior).
- Ação **Importar extrato**: escolher a conta ou o cartão → enviar o arquivo → resumo (novas, conciliadas, para revisão).
- **Detalhe de uma movimentação:** duas datas, rateio, vínculos (parcelas, estorno, recorrência, linha importada) e histórico de alterações.

### Planejamento
- **Projeção por ciclo** até o horizonte: entradas, saídas e saldo, com os ciclos distantes como estimativa e as linhas de mapa celeste ao fundo (D28).
- **Recorrências:** lista, criar e editar, encerrar.
- **Envelopes:** valores por ciclo.
- **Reserva de emergência:** meta sugerida, progresso em meses e custo essencial.

### Contas (em "Mais")
- Contas, com saldo atual e conferência por snapshot.
- **Cartões → faturas** (abertas, fechadas, pagas), com fechamento estimado ou real, vencimento, pagamento planejado e compras da fatura.
- **Caixinha Turbo:** saldo, aportes, resgates e rentabilidade.

### Pessoas (em "Mais")
- **Pai:** saldo do caixa, botão "liberar sobra agora", histórico de entradas, pagamentos e sobras liberadas.
- **Renan:** itens item a item pendentes, compensação do ciclo (valor líquido, quem deve a quem), compras parceladas compartilhadas e um botão "registrar acerto".

### Relatórios (em "Mais")
- Para onde vai o dinheiro (categoria → subcategoria, sua parte, por competência).
- Comparação entre ciclos. Alternância entre ciclo e mês do calendário.
- Fluxo de caixa. Evolução do patrimônio.

### Configurações (em "Mais")
- Categorias · regras de categorização · contas e cartões · feriados extras · pessoas.
- Segurança: senha, 2FA, códigos de recuperação, sessões ativas.
- Dados: exportar backup, status do último backup.

## 3. Fluxos principais

### F1 — Lançamento rápido (celular) ✅ D14
✦ → valor → categoria (sugerida pelas mais usadas) → conta ou cartão (padrão: o último usado) → [opcional: dividir com o Renan, parcelas, data] → salvar.
- Se for cartão, o sistema informa a fatura em que a compra cai, sem aviso de incerteza (D19).
- Na importação, o lançamento é conciliado automaticamente (D14).

### F2 — Ritual do ciclo, em dois momentos ✅ D45

**F2a — Começar o ciclo (dia 10, ~2 min, celular)**
1. A partir do dia do salário, o Início mostra o card **"Começar o ciclo"** com os previstos do dia: salário, envelopes (Alimentação, Transporte), Pix da fatura do Bradesco, aluguel, seu convênio.
2. Um toque confirma cada item (ou ajusta o valor). A importação posterior concilia esses lançamentos (D41).
3. O card some quando todos estiverem confirmados ou descartados.

**F2b — Fechar o ciclo anterior (quando os dados estiverem completos, computador)**
1. Importar extratos e faturas das 4 fontes.
2. Resolver a **fila de revisão**.
3. Conferir os saldos reais (snapshot) de cada conta e da Caixinha.
4. Confirmar ou descartar os previstos restantes do ciclo.
5. Fazer a **compensação com o Renan** e registrar o acerto.
6. **Fechar o ciclo** → resumo do ciclo, com uma constelação de conclusão (D28).
- O app lembra a partir do dia 10 e **sugere fechar até o dia 20** (depois do fechamento das duas faturas). Enquanto isso o ciclo anterior fica aberto, sem afetar Livre para gastar nem projeção.
- Fechar é **opcional para os números**: serve para congelar o histórico (D15) e alimentar médias (custo essencial, RN-14), que usam só ciclos fechados.

### F3 — Importação de extrato ✅ D14, D21–D23
Escolher a origem → enviar o arquivo → o sistema rejeita arquivo ou linhas repetidos → conciliação na ordem da RN-13 → resumo → revisão dos ambíguos.

### F4 — Dinheiro do pai ✅ D24
Entrada do pai (importada ou manual) → classificar como "Entrada do pai" → o seu convênio vira receita → o resto vai para o caixa → pagar no mesmo dia o convênio dele e a Meta (pagamentos "com dinheiro do pai") → a sobra vira receita no fim do dia ou pelo botão "liberar sobra agora" (D39).

### F5 — Compra compartilhada parcelada ✅ D10
Novo lançamento → "pago por: eu / Renan" → valor total e parcelas → dividir 50% → o sistema gera as parcelas, as despesas da sua metade e os valores a acertar em cada ciclo.

### F6 — Estorno ✅ D16
Crédito importado com descrição de estorno → vai para a revisão → "vincular à compra" → escolher a compra (e as parcelas) → o sistema aplica a RN-08.

### F7 — Login ✅ D31, D34, D35
E-mail e senha → código do app autenticador (em dispositivo novo) → sessão lembrada até expirar por inatividade. **Perdeu o celular:** código de recuperação → configurar o 2FA de novo.
