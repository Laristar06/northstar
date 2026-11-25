# ✦ Northstar — Documentação do produto

Sistema pessoal de gestão financeira. Esta pasta é a **referência oficial** para todo o desenvolvimento: qualquer implementação deve seguir as decisões registradas aqui, e qualquer mudança de decisão deve ser registrada primeiro.

**Status (2026-11-25):** brainstorming concluído · 48 decisões aprovadas · etapas 4 (modelo de dados, D41), 5 (arquitetura, D42–D43) 6 (design system, D44), 7 (telas, D45–D47) e 8 (plano do MVP, D48) concluídas — **planejamento completo**. Os itens 💡 e ⏳ são resolvidos nas etapas correspondentes. **Etapa atual: 9 — implementação, Fase 0 (fundação).**

| # | Documento | Conteúdo |
|---|---|---|
| 00 | [Registro de descoberta](00-registro-descoberta.md) | Fatos confirmados, **decisões D1 a D48**, sugestões não aprovadas, pendências |
| 01 | [Produto](01-produto.md) | Visão, propósito, objetivos, problemas resolvidos, contexto, funcionalidades priorizadas |
| 02 | [Requisitos](02-requisitos.md) | Requisitos funcionais (RF) e não funcionais (RNF) |
| 03 | [Regras de negócio](03-regras-de-negocio.md) | RN-01 a RN-15 + cenários de teste |
| 04 | [Fluxos, telas e navegação](04-fluxos-telas-navegacao.md) | Navegação, conteúdo de cada tela, fluxos principais |
| 05 | [Design system](05-design-system.md) | Tokens, tipografia, elementos celestes · [prévia visual](https://claude.ai/artifact/QJRAZHCEztkT7PUJhffzTT) |
| 06 | [Modelo de dados](06-modelo-de-dados.md) | Entidades e relacionamentos (proposta inicial) |
| 07 | [Arquitetura e stack](07-arquitetura-e-stack.md) | Stack, camadas, segurança, backup, erros, PWA |
| 08 | [MVP, roadmap e riscos](08-mvp-roadmap-riscos.md) | Definição de pronto, fases, riscos, pendências |
| 09 | [Operação](09-operacao.md) | Contas, variáveis de ambiente, backup e restauração |

**Legenda usada nos documentos:** ✅ aprovado · 💡 sugestão ainda não aprovada · ⏳ pendente.

**Regras permanentes do projeto:**
- Nenhum código antes de o planejamento ser aprovado.
- **Quarentena de 7 dias** para qualquer ferramenta ou dependência (D33).
- Auditoria de segurança com `cloudflare/security-audit-skill` nos marcos (D32).
- 🔔 Ao terminar o MVP: implementação do **usuário do Renan** (V2).
