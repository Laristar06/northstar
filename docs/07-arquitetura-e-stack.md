# 07 — Arquitetura técnica e stack

> Decisões D29, D31–D35, D42 e D43. **Etapa 5 concluída (D43).**

## 1. Stack aprovada

| Camada | Escolha | Por quê | Trade-off aceito |
|---|---|---|---|
| Framework | **Next.js + TypeScript** | É React, que a usuária conhece. Front e back no mesmo projeto. Nativo da Vercel | Acoplamento ao ecossistema Next/Vercel |
| Hospedagem | **Vercel** (gratuito) | Escolha da usuária. Deploy simples e HTTPS | O plano gratuito é para uso pessoal e não comercial, o que é compatível |
| Banco | **PostgreSQL no Neon** (gratuito) | **Não pausa** (escala a zero e religa sozinho). 1 GB é suficiente. Sem cobrança surpresa | Espera de ~1 s no primeiro acesso. **Restauração de só 6 h** → backup próprio obrigatório |
| ORM | **Drizzle** | SQL tipado, próximo do SQL que a usuária conhece. Migrações versionadas. Portável | Menos "mágica" que um ORM pesado: é intencional |
| Autenticação | **Better Auth** (e-mail e senha + 2FA TOTP + códigos de recuperação) | Hash, limite de tentativas, 2FA e sessões revogáveis embutidos. Menos código de segurança nosso | Biblioteca mais nova que o Auth.js (mitigado pela auditoria da D32) |
| Gerenciador de pacotes | **pnpm** com `minimumReleaseAge` = 10080 | Faz cumprir a **quarentena de 7 dias** (D33) | Correções urgentes exigem exceção explícita |
| Testes | **Vitest** (domínio) ✅ D43 | Rápido, TypeScript nativo | — |
| Validação | **Zod** ✅ D43 | Um mesmo esquema valida formulários, Server Actions e importação | — |

**Alternativas descartadas:**
- **Supabase:** pode pausar no plano gratuito, e o plano pago tem custo mensal (D29).
- **Auth.js:** não traz hash de senha, limite de tentativas nem 2FA para e-mail e senha, e hoje está em modo de manutenção (D35).
- **Login com Google:** a usuária preferiu e-mail e senha (D31).

## 2. Arquitetura em camadas

```
┌───────────────────────────────────────────────────────┐
│ UI (React Server/Client Components, PWA)              │  app/
├───────────────────────────────────────────────────────┤
│ Aplicação: casos de uso                               │  server/actions, server/services
│  (lançar compra, importar extrato, fechar ciclo…)     │  ← validação Zod, autorização, transação de BD
├───────────────────────────────────────────────────────┤
│ DOMÍNIO: TypeScript puro, sem I/O                     │  domain/
│  dinheiro, datas/ciclos, calendário, faturas,         │  ← 100% testado (RN-01…RN-15)
│  recorrências, conciliação, rateio, caixa do pai,     │
│  livre para gastar, projeção, estornos                │
├───────────────────────────────────────────────────────┤
│ Infraestrutura                                        │  infra/
│  Drizzle (repositórios), parsers OFX/CSV, backup      │
└───────────────────────────────────────────────────────┘
```

**Princípios:**
- **O domínio não importa nada de Next, Drizzle ou React.** Ele recebe dados e devolve resultados. Isso permite testar todas as regras sem banco.
- **Toda mutação** passa por um caso de uso que (1) valida com Zod, (2) verifica o dono (`owner_id`), (3) executa numa **transação de banco** e (4) grava a auditoria quando aplicável.
- **Leituras pesadas** (projeção, Livre para gastar) são calculadas no servidor a partir do domínio. Cache só se a medição mostrar necessidade.
- **API:** Server Actions e Route Handlers internos. **Não há API pública no MVP**, e a superfície de ataque fica mínima ✅ D43.

## 3. Dinheiro, datas e precisão
- **Centavos inteiros** (`bigint` no banco, `number` seguro no TS até 2^53 centavos, muito acima de qualquer valor pessoal). Formatação BRL só na UI.
- **Arredondamento de rateio:** o centavo excedente vai para "Eu" ✅ D38 (ex.: R$ 82,01 → R$ 41,01 / R$ 41,00).
- **Datas de negócio** como `date` / string ISO `YYYY-MM-DD`. Nada de `Date` com fuso nas regras. Fuso de referência America/Sao_Paulo para definir "hoje".

## 4. Segurança
| Área | Medida |
|---|---|
| Senhas | Hash forte pelo Better Auth (scrypt padrão ou Argon2id configurado) · mínimo de 12 caracteres · checagem contra senhas vazadas (Have I Been Pwned, só um prefixo do hash é enviado) ✅ D43 |
| Login | Limite de tentativas · 2FA TOTP em dispositivo novo · códigos de recuperação |
| Sessão | Cookie httpOnly/Secure/SameSite=Lax · expiração após **30 dias sem uso**, renovada a cada acesso ✅ D43 · sessões listáveis e revogáveis |
| Autorização | Todo acesso filtrado por `owner_id` no caso de uso. **RLS no Postgres na V2** |
| Cabeçalhos | CSP restritiva, HSTS, `X-Content-Type-Options`, `frame-ancestors 'none'` |
| Uploads | Extratos processados em memória e validados (tamanho, tipo, parser estrito). O arquivo bruto não é armazenado, só o hash e as linhas ✅ D38 |
| Segredos | Somente em variáveis de ambiente da Vercel e do GitHub. Nunca no repositório |
| Banco | Usuário de aplicação com privilégios mínimos. Conexão TLS |
| Cadeia de suprimentos | D33: quarentena de 7 dias, lockfile, `ignore-scripts`/allowlist de builds, revisão de toda dependência nova |
| Auditoria | `cloudflare/security-audit-skill` (D32): após a autenticação, antes da 1ª publicação e antes da V2 |

## 5. Backup e recuperação (D29)
- **Semanal e automático:** um workflow agendado faz um `pg_dump` do Neon → **criptografa** o arquivo → grava num **repositório privado no GitHub, separado do código** ✅ D42. A chave de criptografia fica só com a usuária; o repositório nunca vê dados em claro.
- **Sob demanda:** exportação pela tela de Configurações e automática antes de reabrir um ciclo ou importar um lote grande.
- **Retenção** ✅ D43: **todas** as cópias semanais são mantidas (arquivos pequenos; mais simples e seguro que rotação).
- **Teste de restauração** documentado e executado ao menos uma vez antes da 1ª publicação.

## 6. Tratamento de erros
- **Erros de domínio** (ex.: "estorno excede o valor da compra") retornam como resultado tipado, com uma mensagem clara em pt-BR. Não são exceções genéricas.
- **Erros inesperados** são registrados no servidor sem dados sensíveis, e a UI mostra uma mensagem genérica com opção de tentar de novo.
- **Importação nunca é parcial em silêncio:** ou o lote entra numa transação, ou nada entra, e o resumo diz o que aconteceu.

## 7. Responsividade e PWA
- Layout pensado primeiro para o celular. Barra inferior no celular e lateral no computador (D13).
- Manifesto, ícones (✦) e instalação na tela inicial. **No MVP não há escrita offline** ✅ D43, porque a sincronização offline de dados financeiros é complexa e arriscada.

## 8. Organização do repositório ✅ D43
```
northstar/
├─ docs/                  # esta documentação
├─ src/
│  ├─ app/                # rotas e telas (Next.js)
│  ├─ components/         # UI e design system (tokens)
│  ├─ domain/             # regras de negócio puras + testes
│  ├─ server/             # casos de uso, actions, auth
│  └─ infra/              # db (schema Drizzle, migrações), importers, backup
├─ .github/workflows/     # backup semanal, CI de testes
└─ .npmrc / pnpm-workspace.yaml  # minimumReleaseAge, segurança de instalação
```

## 9. Expansão futura
- **V2, Renan:** login próprio, espaço privado e espaço "Casa". `person.user_id` ligado. RLS ativado. Auditoria de segurança antes de liberar.
- O modelo já admite: pagamento parcial de fatura, tema claro, novos tipos de investimento, anexos e Open Finance.

## 10. Rotinas agendadas ✅ D43
| Rotina | Onde roda | Quando | Falha / atraso |
|---|---|---|---|
| Liberação da sobra do pai (D39, D41) | Agendador gratuito da Vercel (Cron) | Diária, entre 0h e 1h (America/Sao_Paulo) | Recalculada na abertura do app; operação idempotente |
| Backup criptografado (D42) | GitHub Actions no repositório do código → grava no repositório privado de backups | Semanal | Falha gera alerta por e-mail do GitHub; exportação manual disponível |
