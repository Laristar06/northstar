# 02 — Requisitos

> Cada requisito aponta para a decisão de origem em [00-registro-descoberta.md](00-registro-descoberta.md).
> Itens marcados com 💡 foram derivados por mim na síntese e **precisam de validação**.

## Requisitos funcionais

### RF-01 Contas e cartões
| ID | Requisito | Origem |
|---|---|---|
| RF-01.1 | Cadastrar contas dos tipos corrente, investimento e carteira, com saldo inicial e data | D3, D21 |
| RF-01.2 | Cadastrar cartões com vencimento, regra de fechamento (N dias úteis ou corridos antes do vencimento) e regra de pagamento planejado (no vencimento, no dia do salário ou em dia fixo) | D18, D23 |
| RF-01.3 | Faturas por cartão com status aberta, fechada ou paga. A data estimada pode ser ajustada manualmente, e a fatura importada é a fonte da verdade | D18, D19 |
| RF-01.4 | Registrar saldos reais de conferência (snapshot) por conta, usados na conciliação e na rentabilidade da Caixinha | D3, D14 |

### RF-02 Movimentações
| ID | Requisito | Origem |
|---|---|---|
| RF-02.1 | Lançar receita, despesa, transferência, compra no cartão (à vista ou parcelada), pagamento de fatura e estorno | D16, D21, D22 |
| RF-02.2 | Toda movimentação tem **data de competência** e **data de caixa** | D17 |
| RF-02.3 | Status **prevista**, **confirmada**, **em atraso** (derivado) ou **descartada** | D20 |
| RF-02.4 | Compra parcelada gera N parcelas, cada uma na fatura correspondente | D10, D17 |
| RF-02.5 | Divisão (rateio) por pessoa em percentual (padrão 50%), com modo de acerto item a item ou por ciclo | D5, D9, D48 ✅ |
| RF-02.6 | Lançar compra compartilhada **paga por outra pessoa** (cartão do Renan), sem afetar contas próprias | D10 |
| RF-02.7 | Estorno vinculado à compra original: parcial limitado ao valor original; em compra parcelada, cancela as parcelas futuras | D16 |
| RF-02.8 | Busca por texto e filtros por período, conta, cartão, categoria, pessoa, tipo e status | Briefing ✅ D47 |
| RF-02.9 | Lançamento rápido no celular (botão ✦) e atalho de teclado no computador | D13 |

### RF-03 Categorias
| ID | Requisito | Origem |
|---|---|---|
| RF-03.1 | Hierarquia em dois níveis, com marcação de **essencial** na subcategoria | D7 |
| RF-03.2 | Conjunto inicial: Moradia, Saúde, Alimentação, Transporte, Casa, Pessoal, Lazer, Assinaturas e serviços, Pets, Outros e Receitas | D7, D8 |
| RF-03.3 | Corrigir categoria e descrição a qualquer momento, inclusive em ciclo fechado | D15 |

### RF-04 Ciclos e calendário
| ID | Requisito | Origem |
|---|---|---|
| RF-04.1 | Ciclo padrão do dia 10 ao dia 9. Mês do calendário disponível como filtro nos relatórios | D6 |
| RF-04.2 | Calendário de dias úteis com feriados nacionais e feriados extras cadastrados manualmente | D18 |
| RF-04.3 | Ajustes de dia útil: salário (anterior), fechamento de fatura (contagem em dias úteis) e vencimentos (seguinte) | D6, D18 |
| RF-04.4 | Fechar o ciclo com trava parcial. Reabrir exige ação explícita, que fica registrada | D15 |

### RF-05 Recorrências e projeção
| ID | Requisito | Origem |
|---|---|---|
| RF-05.1 | Recorrências mensais e semanais, de valor fixo ou variável (média dos 3 últimos valores reais) | D20, D24 |
| RF-05.2 | Geração de previstos até o horizonte: **fim da última parcela ativa, com mínimo de 3 ciclos** | D20 |
| RF-05.3 | A confirmação substitui o previsto, por importação ou manualmente. Diferenças acima de 20% vão para a revisão | D20 |
| RF-05.4 | Alterar uma recorrência afeta só os previstos futuros | D20 |
| RF-05.5 | Projeção por ciclo, com os ciclos distantes indicados como estimativa | D20 |

### RF-06 Envelopes
| ID | Requisito | Origem |
|---|---|---|
| RF-06.1 | Envelopes virtuais sobre o saldo de uma conta (Alimentação R$ 500, Transporte ~R$ 60), com valor por ciclo e categorias vinculadas | D11, D14 |
| RF-06.2 | Mostrar o consumo e o restante do envelope no ciclo | D11 |

### RF-07 Pessoas
| ID | Requisito | Origem |
|---|---|---|
| RF-07.1 | Cadastro de pessoas separado de usuários | D5 |
| RF-07.2 | **Caixa do pai:** entradas, pagamentos com o dinheiro do pai (sem previsão), liberação da sobra no fim do dia e botão "liberar sobra agora" | D1, D24, D39 |
| RF-07.3 | **Acerto com o Renan:** fixos acertados item a item; pets, casa e parcelas compensados no fim do ciclo em um valor líquido | D9 |
| RF-07.4 | Valores a receber **não contam** no Livre para gastar até serem recebidos | D12 |

### RF-08 Importação
| ID | Requisito | Origem |
|---|---|---|
| RF-08.1 | Importar OFX e CSV de: conta Nubank, cartão Nubank, conta Bradesco e cartão Bradesco (formato ⏳) | D14 |
| RF-08.2 | Rejeitar a reimportação do mesmo arquivo e de linhas já importadas | D14, D38, D41 ✅ (hash do arquivo + hash da linha) |
| RF-08.3 | Conciliação com lançamentos manuais e previstos (valor, data próxima e conta) | D14, D20 |
| RF-08.4 | Casar automaticamente as duas pontas de uma transferência e reconhecer o Pix de pagamento de fatura | D21, D22, D23 |
| RF-08.5 | Regras de categorização automática por padrão de descrição | D14, D48 ✅ (regra criada ao corrigir a categoria) |
| RF-08.6 | Fila de revisão para casos ambíguos, estornos e diferenças de valor | D14, D16, D20 |

### RF-09 Planejamento e reserva
| ID | Requisito | Origem |
|---|---|---|
| RF-09.1 | Custo essencial mensal calculado com base nas subcategorias essenciais | D4, D7 |
| RF-09.2 | Meta de reserva sugerida em meses de custo essencial, com o progresso mostrado em meses | D4 |
| RF-09.3 | Caixinha Turbo: aportes, resgates e rentabilidade (saldo − aportes líquidos) | D3 |

### RF-10 Início
| ID | Requisito | Origem |
|---|---|---|
| RF-10.1 | **Livre para gastar até o dia 10** como número principal | D11, D12 |
| RF-10.2 | Saldo previsto no fim do ciclo · comprometido para o próximo ciclo e os seguintes · envelopes · próximos vencimentos (inclui faturas; sem alerta de cobrança do pai) · acerto com o Renan · reserva | D11, D17, D24, D39 |

### RF-11 Relatórios
| ID | Requisito | Origem |
|---|---|---|
| RF-11.1 | Gastos por categoria e subcategoria por competência, considerando só a sua parte | D5, D17 |
| RF-11.2 | Comparação entre ciclos e filtro por mês do calendário | D6 |
| RF-11.3 | Estornos indicados no ciclo em que acontecem | D16 |
| RF-11.4 | Fluxo de caixa e evolução do patrimônio (contas + Caixinha) | Briefing ✅ D47 |

### RF-12 Conta e segurança
| ID | Requisito | Origem |
|---|---|---|
| RF-12.1 | Login com e-mail e senha e 2FA por app autenticador em dispositivo novo | D31, D34 |
| RF-12.2 | Códigos de recuperação gerados no cadastro | D35 |
| RF-12.3 | Listar e encerrar sessões ativas | D35, D43 ✅ |
| RF-12.4 | Exportação manual dos dados (backup sob demanda) | D29 |

## Requisitos não funcionais

| ID | Categoria | Requisito | Origem |
|---|---|---|---|
| RNF-01 | Exatidão | Valores em **centavos inteiros**. Datas de competência e caixa **sem fuso** (fuso de referência America/Sao_Paulo). Regras de domínio cobertas por testes automatizados | D29 |
| RNF-02 | Segurança | Hash de senha forte, limite de tentativas, cookies seguros, 2FA, sessões revogáveis e HTTPS | D31, D34, D35 |
| RNF-03 | Segurança | Auditoria com `cloudflare/security-audit-skill` nos marcos definidos | D32 |
| RNF-04 | Cadeia de suprimentos | **Quarentena de 7 dias** para qualquer ferramenta ou dependência, lockfile versionado e scripts de instalação bloqueados | D33 |
| RNF-05 | Backup | Backup semanal automático para um destino da usuária, mais uma cópia antes de operações arriscadas. Restauração testada | D29 |
| RNF-06 | Custo | **Sem custo mensal** (planos gratuitos da Vercel e do Neon) | D29 |
| RNF-07 | Disponibilidade | O banco não pode pausar. Uma espera de ~1 s no primeiro acesso depois de um tempo parado é aceitável | D29 |
| RNF-08 | Plataforma | Web responsivo e instalável (PWA), com o celular como prioridade | D13, D43 ✅ |
| RNF-09 | Acessibilidade | WCAG 2.2 AA: contraste, foco visível, navegação por teclado, alvos de 44 px e "reduzir movimento" | D26, D28 |
| RNF-10 | Usabilidade | Lançamento manual em poucos toques. A importação deve ser rápida e repetível | D14 |
| RNF-11 | Manutenibilidade | Regras de negócio num módulo TypeScript puro, independente de interface e banco | D29 |
| RNF-12 | Evolução | Modelo preparado para múltiplos usuários (pessoa ≠ usuário, isolamento por dono, RLS na V2) | D5, D29 |
| RNF-13 | Rastreabilidade | Registro de reaberturas de ciclo e de alterações em valores, datas e exclusões | D15 |
| RNF-14 | Localização | Interface em pt-BR e moeda BRL | — |
