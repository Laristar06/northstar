# Northstar — Registro de descoberta

> Documento vivo da etapa de brainstorming. Diferencia **fatos confirmados**, **decisões aprovadas**, **sugestões não aprovadas** e **pendências**.
> Início: 2026-11-23.

---

## 1. Fatos confirmados

### Situação atual
- Controle anterior: planilha Excel, atualizada no fim do mês — **descontinuada**, considerada "simples e confusa". Não há dados a migrar.
- Dores principais: **(1) digitar tudo dá trabalho**; **(2) não consegue prever o mês seguinte**.
- Objetivos: **montar reserva de emergência** e **entender para onde vai o dinheiro**.

### Renda
- Salário fixo líquido, mesmo valor todo mês, sem 13º, férias, PLR ou IR.
- Cai no **Bradesco**, dia **10**; em fim de semana/feriado, cai no **dia útil anterior**.

### Contas e cartões
- **Bradesco**: conta (central, recebe salário) + cartão (preferencial; concentra as parcelas). Fatura vence dia **15**.
- **Nubank**: conta (envelopes de alimentação/transporte, dinheiro do pai, pagamentos de boletos) + cartão (uso reduzido). Fatura vence dia **16**; paga por transferência do Bradesco no valor exato.
- **Caixinha Turbo (Nubank)**: único investimento; abriga a reserva de emergência.
- Sempre paga a fatura **integral**.
- Sem outros investimentos, bens ou dívidas.

### Envelopes (hoje só mentais, sobre saldo único do Nubank)
- Alimentação: R$ 500,00 transferidos Bradesco → Nubank no dia 10, gastos no débito.
- Transporte: ~R$ 60,00 transferidos Bradesco → Nubank no dia 10.

### Pai (repasses)
- Transfere todo mês para: convênio dela (R$ 486,34, vence dia 10), convênio dele (R$ 1.170,28, vence dia 10; juros de atraso são dele) e campanhas Meta da empresa dele (valor variável).
- Pagamentos feitos pelo Nubank (boleto para convênios, Pix para Meta).
- Às vezes sobra; a sobra fica com ela.

### Renan (marido) — despesas compartilhadas
| Despesa | Divisão | Quem paga | Acerto |
|---|---|---|---|
| Aluguel (R$ 1.486,00; metade R$ 743,00) | 50/50 | Renan | Item a item (ela transfere ~dia 10) |
| Água (R$ 82,00, vence dia 22, paga à proprietária) | 50/50 | Ela | Item a item |
| Energia | 50/50 | Ela | Item a item |
| Pets (2 gatos) | 50/50 | — | Compensação no ciclo |
| Compras para a casa | 50/50 | Quem comprar | Compensação no ciclo |
| Parcelas compartilhadas (ambos os cartões) | 50/50 | Cartão de quem comprou | Compensação no ciclo |
| Alimentação | Cada um a sua (ela R$ 500, ele R$ 550 no cartão alimentação dele) | — | **Não há acerto**; excedente do mercado ele paga |
- Ela não tem acesso às despesas pessoais dele. Parcelas no cartão dele hoje só "de cabeça".

### Uso
- Computador e celular; consulta e registro **ao longo do mês**.
- Fechamento ocorre de ~2 dias antes a ~3 dias depois do dia 10.

---

## 2. Decisões aprovadas

| # | Decisão |
|---|---|
| D1 | **Repasses do pai**: dinheiro para despesas dele/empresa = **valor em trânsito** (não é receita nem despesa). Pagamentos abatem o trânsito. Dinheiro para o convênio dela = receita "Ajuda familiar". **Sobra** após os repasses vira receita "Ajuda familiar". Exibir **saldo em trânsito** com o pai. *(Gatilho da conversão da sobra: pendente.)* |
| D2 | Pagamento parcial/mínimo/rotativo de fatura **fora do MVP**; modelo de dados não deve impedir adição futura. |
| D3 | Caixinha Turbo: acompanhar **saldo, aportes, resgates e rentabilidade**. |
| D4 | Reserva de emergência na **Caixinha Turbo**; **Northstar sugere a meta** a partir do custo essencial real. |
| D5 | **MVP mono-usuário**. Renan é **pessoa**, não usuário. Modelo separa *pessoa* de *usuário* e suporta **despesas divisíveis**. A contabilidade dela registra só **a parte dela**. V2: login do Renan, espaço privado + espaço "Casa". |
| D6 | **Período padrão: ciclo fixo dia 10 → dia 9.** Mês calendário disponível como filtro em relatórios. *(Sub-regra a confirmar: salário antecipado pertence ao ciclo que começa no dia 10.)* |
| D7 | Categorias em **2 níveis**, marcação **essencial** por subcategoria. Transferências, faturas, aportes/resgates, repasses e acertos são **tipos de operação**, não categorias. Categorias: Moradia, Saúde, Alimentação, Transporte, Casa, Pessoal, Lazer, Assinaturas e serviços, Pets, Outros, Receitas. |
| D8 | Pets compartilhados 50/50 com o Renan. |
| D9 | Acerto com o Renan **misto**: fixos (aluguel, água, energia) item a item; eventuais (pets, casa, parcelas) compensados no fim do ciclo. |
| D10 | Compra compartilhada parcelada (em qualquer cartão) é registrada uma vez e gera, por parcela: despesa da parte dela, valor a acertar com o Renan e saída prevista na projeção. |
| D11 | Tela inicial mostra 7 informações com hierarquia; **número principal = "Livre para gastar até o dia 10"**. Secundário: saldo previsto no fim do ciclo. Depois: envelopes, próximos vencimentos (inclui faturas), acerto com Renan, progresso da reserva. |
| D12 | **Livre para gastar** = saldo real (Bradesco + Nubank) − restante dos envelopes − dinheiro do pai em trânsito − compromissos previstos até o fim do ciclo. **Valores a receber (ex.: Renan) só contam depois de efetivamente recebidos.** Caixinha Turbo não entra. |
| D13 | **Navegação em 7 seções**: Início, Movimentações, Planejamento, Contas (contas, cartões/faturas, Caixinha), Pessoas (pai, Renan), Relatórios, Configurações. **Mobile**: barra inferior Início · Movimentações · ✦ (novo lançamento) · Planejamento · Mais (Contas, Pessoas, Relatórios, Configurações). **Desktop**: barra lateral + atalho de teclado para novo lançamento. |
| D14 | **Entrada de dados**: manual durante o ciclo apenas para envelopes e gastos maiores; o restante via importação. Importação faz **conciliação** com lançamentos manuais (valor igual, data próxima, mesma conta); ambíguos vão para **fila de revisão**. Importação deve ser rápida e repetível. |
| D15 | **Ciclos fechados — trava parcial**: categoria e descrição editáveis livremente; valores, datas e exclusões exigem **reabrir o ciclo** (reabertura registrada). |
| D16 | **Estornos e reembolsos** (R1–R7): estorno é movimentação própria vinculada à compra, reduz a despesa na mesma categoria; entra **no ciclo em que ocorre**; estorno parcial limitado ao valor original; estorno de parcelado cancela parcelas futuras e credita as já cobradas; crédito no cartão entra na fatura em que o banco lança (saldo credor rola para a próxima); compra compartilhada tem estorno dividido 50/50 no acerto; reembolso de terceiro reduz a despesa original; acerto com Renan não é reembolso; na importação, estornos são sugeridos e vinculados manualmente via revisão. |
| D17 | **Duas datas por movimentação**: *competência* (data da compra) para relatórios/categorias/comparações/custo de vida; *caixa* (pagamento/vencimento da fatura) para fluxo de caixa, projeção e "livre para gastar". Parcelas: competência no mês da fatura em que são cobradas. Tela inicial mostra o **comprometido para o próximo ciclo** (e ciclos seguintes). |
| D18 | **Fechamento de fatura** configurável por cartão (N dias, úteis ou corridos). Bradesco: **7 dias úteis antes do vencimento**. Vencimento em dia não útil ajustado (a confirmar por banco). Fatura importada é fonte da verdade. **Calendário de dias úteis/feriados é requisito** (nacionais no MVP + feriados extras manuais). |
| D19 | Perto do fechamento, o sistema **escolhe a fatura mais provável** sem aviso; correção na importação. |
| D20 | **Recorrências** (R1–R7): geram previstos; variáveis estimados pela média dos 3 últimos reais (marcados como estimativa); confirmação por importação ou manual, **valor real substitui o previsto**; previsto vencido vira "em atraso" e **continua descontando** do livre para gastar; diferença >20% sinalizada na revisão; alterar recorrência afeta só previstos futuros; término por data, quantidade ou manual. **Horizonte de projeção = até o fim da última parcela ativa (mínimo 3 ciclos)**; todas as recorrências projetadas até o mesmo horizonte; ciclos distantes exibidos como estimativa. |
| D21 | **T1 — Transferência entre contas próprias** é uma única movimentação (origem/destino), sem categoria; na importação, saída e entrada são casadas. Vale para aporte/resgate na Caixinha Turbo. |
| D22 | **T2 — Pagamento de fatura** é transferência conta → cartão, não despesa. Despesa = cada compra. Nubank: Bradesco → saldo Nubank (T1) → fatura Nubank (T2). |
| D23 | **Data planejada de pagamento ≠ vencimento.** Fatura Bradesco é paga **via Pix no dia em que o salário cai** (antes do vencimento dia 15). Cartão guarda regra de pagamento planejado; projeção usa a data planejada. Pix de pagamento de fatura deve ser reconhecido na importação como T2. |
| D24 | **Caixa do pai** (substitui o gatilho pendente da D1): dinheiro do pai é um caixa único em trânsito. Parte do convênio dela vira receita na entrada. Obrigações do pai são recorrências: convênio dele (mensal, R$ 1.170,28, dia 10) e Meta (**semanal, R$ 300**, prevista). **Sobra liberada = saldo do caixa − obrigações pendentes do ciclo**; quando positiva, vira receita "Ajuda familiar" **automaticamente e imediatamente**. Semana sem campanha: **descartar** a Meta prevista. Ela **nunca adianta dinheiro** ao pai — não há "pai te deve"; obrigação sem saldo no caixa fica como **aguardando transferência do pai** (sugestão: alerta de cobrança antes do vencimento). |
| D25 | **Tema**: só escuro no MVP, design system com **tokens semânticos** para permitir tema claro futuro. |
| D26 | **Cor como sinal**: despesas comuns neutras (prata, sinal "−"); `positivo` #6FD4B4; `alerta` #E8B86A; `critico` #EF8A80; `interacao` #8AB4FF; `estimativa` prata apagado com "~". Cor nunca sozinha (sempre sinal/ícone/texto). Validar contraste WCAG AA. |
| D27 | **Tipografia (opção C, aprovada)**: **Instrument Serif** no número principal e títulos de seção; **Inter** com algarismos tabulares para interface, listas e valores. |
| D28 | **Elementos celestes**: campo de estrelas estático e esparso só no fundo/bordas (nunca atrás de números ou dentro de cards); ✦ em logo, favicon, botão de lançamento, carregamento, marcador "agora"; constelação em telas vazias, login e conclusão de fechamento; linhas de mapa celeste só atrás do gráfico de projeção; brilho só em foco, número principal e ✦; animações < 200 ms, sem estrelas piscando/parallax; respeitar "reduzir movimento"; teste do borrão. **Densidade ajustada após a prévia: mais estrelas** (topo + laterais ao longo de toda a tela, ainda fora da área dos números e dos cards). Identidade geral da prévia aprovada ("está como eu imaginei"). Prévia: https://claude.ai/artifact/QJRAZHCEztkT7PUJhffzTT |
| D29 | **Stack**: Next.js + TypeScript na **Vercel** (gratuito); PostgreSQL no **Neon** (gratuito, **sem custo mensal**; não pausa — escala a zero e religa no acesso); **Drizzle ORM**; autenticação: ~~Auth.js~~ → **Better Auth** (ver D31, D34, D35); regras de negócio em módulo TS puro com testes; dinheiro em centavos inteiros; datas sem fuso; **backup semanal próprio obrigatório** (restauração do Neon gratuito é de só 6 h) + cópia antes de operações arriscadas; RLS na V2. |
| D30 | **Fora do MVP**: anexos de comprovantes, orçamento por categoria (envelopes cobrem), metas além da reserva, indicadores além de "meses de reserva", importação de PDF (salvo se a fatura Bradesco exigir), notificações push, pagamento parcial de fatura, login do Renan, tema claro, Open Finance. **Lembrete pedido pela usuária: ao terminar o MVP, ir para a implementação do usuário do Renan (V2).** |
| D31 | **Login por e-mail e senha.** Obrigatórios: hash de senha forte (Argon2id ou scrypt), limite de tentativas com bloqueio progressivo, sessão em cookie seguro (httpOnly/Secure/SameSite) com expiração por inatividade, senha longa (12+) checada contra listas de vazadas. |
| D32 | **Auditoria de segurança com a skill `cloudflare/security-audit-skill`** (MIT) em marcos: após a autenticação, antes da 1ª publicação na Vercel e antes de liberar o usuário do Renan. Ler conteúdo e scripts da skill antes de instalar; instalar só na fase de implementação (respeitando D33). |
| D33 | **Quarentena de 7 dias para atualizações**: nenhuma ferramenta de desenvolvimento ou dependência é instalada/atualizada em versão com menos de 7 dias de lançamento (inclui instalação inicial). Gerenciador **pnpm** com `minimumReleaseAge` = 10080 min, lockfile versionado, scripts de instalação bloqueados por padrão. Correção de segurança urgente com < 7 dias: decidir com a usuária, nunca contornar sozinho. |
| D34 | **Verificação em duas etapas (TOTP, app autenticador)** obrigatória no login de dispositivo novo. |
| D36 | **Modelo contábil de partidas dobradas** (etapa 4): cada evento gera lançamentos que somam zero entre contas internas (contas bancárias, cartões como dívida, caixa do pai como dinheiro de terceiro, a receber/a pagar do Renan, receitas e despesas por categoria). Interface continua simples; usuária nunca vê débito/crédito. Substitui a tabela única com `kind` proposta em 06-modelo-de-dados.md. |
| D37 | **Salário antecipado** (dia 10 não útil → cai antes): lançamento mantém a **data real** (saldo real muda no dia), mas é **atribuído ao ciclo que começa no dia 10** (vale para receitas marcadas como salário). **Não entra no Livre para gastar do ciclo que está terminando.** Resolve a sub-regra pendente da D6. Também: com partidas dobradas, competência e caixa decorrem das datas de cada evento (compra × pagamento); parcela datada no mês da fatura. |
| D38 | **Detalhes de modelagem**: (1) centavo excedente de rateio fica com a usuária ("Eu"); (2) arquivo do extrato **não é armazenado** — só hash do arquivo + linhas extraídas com texto original; (3) **exclusão lógica** com data e motivo (sai de telas e cálculos; linha importada volta para revisão). |
| D39 | **Caixa do pai revisado (substitui partes da D24)**: obrigações do pai (convênio dele e Meta) **não são previstas** — só existem quando ele transfere e ela paga (sempre no mesmo dia). **Sobra = saldo restante do caixa no fim do dia** da transferência → receita "Ajuda familiar" automática; botão **"liberar sobra agora"**. Sem alerta de cobrança do convênio do pai (aceito). **Convênio dela (R$ 486,34, dia 10) é previsto** como despesa; a ajuda do pai para ele **não é prevista** (conservador: Livre para gastar fica menor até o pai transferir). Motivo: a janela por ciclo liberava dinheiro do pai como sobra (convênio vence no dia 10 = início do ciclo seguinte) e a previsão semanal da Meta travava a sobra para sempre. |
| D40 | **Envelopes**: sobra no fim do ciclo **acumula** no envelope (ex.: R$ 80 + R$ 500 = R$ 580). Falta não deve ocorrer (sempre separa R$ 500); como proteção, se acabar, o gasto continua na categoria, envelope fica negativo e o excedente sai do Livre para gastar. Valor do envelope pode aumentar no futuro → valor com **vigência por ciclo** (histórico preservado). |
| D41 | **Modelo de dados v2 aprovado** (partidas dobradas, `docs/06`), com: janela de conciliação **±3 dias** (manuais) e **±5 dias** (previstos de recorrência), mesmo valor e mesma conta · rendimento da Caixinha como receita **"Rendimentos"**, separada do salário · liberação da sobra do pai às **0h America/Sao_Paulo** por rotina agendada, com cálculo na abertura do app se a rotina não tiver rodado. **Etapa 4 concluída.** |
| D42 | **Destino do backup:** repositório **privado no GitHub, separado do código** (a usuária já tem conta). Rotina semanal agendada gera o dump, **criptografa** e grava no repositório. Botão de exportação manual mantido. **Chave de criptografia guardada pela usuária** (ex.: gerenciador de senhas): risco aceito de perda irreversível se a chave se perder. |
| D43 | **Pacote de arquitetura aprovado:** sessão expira após **30 dias sem uso** (renovada a cada acesso; 2FA em dispositivo novo) · checagem de **senhas vazadas** (Have I Been Pwned, só prefixo do hash) · Vitest + Zod · sem API pública · sem escrita offline no MVP · rotina diária 0h–1h (Vercel Cron) para a sobra do pai, com recálculo na abertura · backup: **todas** as cópias mantidas · organização de pastas do `07` §8. **Etapa 5 concluída.** |
| D44 | **Design system fechado:** correções de contraste (texto secundário não vai em texto pequeno sobre Blue Slate · `#3A5A8C` sai dos gráficos · novo token `border-strong` `#64748E` para campos e controles) · escala tipográfica 64/72 · 24 · 14–15 · 12–13 px · raios 16/12/999 · espaçamento base 4 px · cards com borda sem sombra · alvos de 44 px · ícones de traço fino. **Etapa 6 concluída.** |
| D45 | **Ritual do ciclo em dois momentos:** (a) **começar o ciclo** no dia do salário, confirmando os previstos com um toque cada (card no Início); (b) **fechar o ciclo anterior** quando os dados estiverem completos, com lembrete a partir do dia 10 e sugestão de fechar **até o dia 20**. O ciclo anterior aberto não afeta Livre para gastar nem projeção. Motivo: a fatura aberta pode não ser exportável no dia 10 (R1), o que forçaria reabrir ciclos. |
| D46 | **Movimentações e computador:** abas **Todas · Previstas · Revisão** (Revisão com contador, também como ponto no ícone da barra inferior) · atalhos **N** (lançamento rápido) e **/** (busca) no computador · paleta de gráficos fechada com a skill de visualização a partir do prata e azuis da marca, cores semânticas só para significado (validação visual na prévia). |
| D47 | **Telas aprovadas na prévia** (Início no dia 10, Movimentações, Planejamento, Pai, Relatórios) e **paleta de gráficos**: uma série em `#8AB4FF`; duas séries `#5B97E3` (azul) e `#7C54BE` (violeta), com legenda e rótulo direto; sequencial `#C4D8FF→#3F64A0`; no máximo 2 séries por gráfico. **Etapa 7 concluída.** |
| D48 | **Plano do MVP aprovado:** fases 0–6 do `08` (Pessoas antes de Importação; uso real a partir do fim da Fase 4) · arquivos reais de exportação das 4 fontes entregues durante as Fases 1–3, guardados **fora do repositório**, testes só com cópias anonimizadas · rateio armazenado como **percentual** (padrão 50%) · regra de categorização criada ao corrigir uma categoria ("usar sempre para essa descrição?") · excluir lançamento conciliado devolve a linha à revisão · salário e energia informados na configuração; fechamento do Nubank e ajuste de vencimento por banco tirados das faturas reais; meta da reserva começa em **6 meses** (ajustável). **Etapa 8 concluída — planejamento completo.** |
| D35 | **Better Auth** substitui o Auth.js (hash de senha, limite de tentativas, 2FA e sessões revogáveis embutidos). **Códigos de recuperação** gerados no cadastro para recuperar acesso (sem serviço de e-mail). |

---

## 3. Sugestões ainda não aprovadas
- Importação de extratos/faturas (OFX/CSV) como principal meio de entrada, com regras de categorização automática. Open Finance só em versão futura.
- Casamento automático de transferências entre contas próprias (evitar dupla contagem).
- Pagamento de fatura tratado como transferência conta → cartão (passivo).
- Envelopes virtuais sobre o saldo do Nubank (Alimentação / Transporte / Fatura / Pai / Livre).
- Indicador "meses de reserva" como principal métrica de saúde financeira.
- Investimentos + Patrimônio fundidos em uma só visão.
- Divisão armazenada como percentual (padrão 50%).
- PWA responsivo em vez de app nativo (avaliar na etapa técnica).
- Calendário de dias úteis/feriados para salário (dia útil anterior) e vencimentos (dia útil seguinte).
- Importar meses anteriores para formar histórico do custo de vida.
- Subcategorias propostas de Pets: Ração ✱, Areia ✱, Veterinário e vacinas ✱, Petiscos e brinquedos, Acessórios.

## 4. Pendências
- Quem paga as despesas dos pets hoje.
- Validar formatos reais de exportação (prioridade: fatura do cartão Bradesco).
- Regra de fechamento da fatura do Nubank (vence dia 16).
- Valor do salário e da energia (para previsão — informar quando conveniente).
