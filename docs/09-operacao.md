# 09 — Operação: configuração, backup e restauração

> Etapa 9, Fase 0. Passo a passo para colocar o Northstar no ar e recuperar dados.
> Segredos **nunca** entram no repositório nem nesta documentação.

## 1. Contas (uma vez)

| Serviço | O que criar | Observação |
|---|---|---|
| **GitHub** | Repositório privado `northstar` (código) ✅ já existe · repositório privado **`northstar-backups`** | O de backups fica vazio; só a rotina escreve nele |
| **Neon** | Projeto `northstar`, região **São Paulo (aws-sa-east-1)** se disponível, banco `northstar` | Anotar a versão do Postgres (ex.: 17) |
| **Vercel** | Entrar com o GitHub e importar o repositório `northstar` | Só depois da Fase 0 testada localmente |

## 2. Variáveis de ambiente

Local: copiar `.env.example` para **`.env.local`** e preencher.

| Variável | Onde | Valor |
|---|---|---|
| `DATABASE_URL` | `.env.local`, Vercel | Conexão do Neon (com `sslmode=require`) |
| `BETTER_AUTH_SECRET` | `.env.local`, Vercel | 32 bytes aleatórios (comando no `.env.example`); **um diferente para produção** |
| `BETTER_AUTH_URL` | `.env.local`, Vercel | `http://localhost:3000` local; a URL da Vercel em produção |
| `ALLOW_SIGNUP` | só durante o cadastro | `true` para criar a conta; **remover em seguida** |

## 3. Primeira execução (local)

```bash
pnpm install
pnpm db:migrate          # cria as tabelas no Neon
# no .env.local, ALLOW_SIGNUP=true
pnpm dev                 # abrir http://localhost:3000/cadastro
# criar a conta → configurar o 2FA → guardar os códigos de recuperação
# no .env.local, apagar ALLOW_SIGNUP e reiniciar o pnpm dev
```

## 4. Backup semanal (D42)

**Chave de criptografia (age)** — gerada **na máquina da usuária**, nunca no GitHub:
1. `age-keygen -o northstar-backup.key` → mostra a chave **pública** (`age1…`).
2. Guardar o arquivo `northstar-backup.key` (chave **privada**) no gerenciador de senhas **e** numa cópia offline (R13). Depois apagar o arquivo do disco.

**Deploy key** (escrita só no repositório de backups):
1. `ssh-keygen -t ed25519 -f backup_deploy -N "" -C northstar-backup`
2. `northstar-backups` → Settings → Deploy keys → adicionar `backup_deploy.pub` **com** "Allow write access".
3. Apagar os dois arquivos locais depois do passo seguinte.

**No repositório `northstar`** → Settings → Secrets and variables → Actions:
- Secrets: `BACKUP_DATABASE_URL`, `BACKUP_DEPLOY_KEY` (conteúdo de `backup_deploy`).
- Variables: `BACKUP_AGE_RECIPIENT` (`age1…`), `BACKUP_REPO` (`usuario/northstar-backups`), `PG_MAJOR`.

Teste: Actions → "Backup semanal" → **Run workflow**. Um arquivo `.dump.age` deve aparecer no repositório de backups.

## 5. Restauração (testar antes da 1ª publicação — RNF-05)

1. Baixar o `.dump.age` desejado do repositório de backups.
2. `age --decrypt -i northstar-backup.key -o northstar.dump arquivo.dump.age` (usar a chave **guardada**, não uma cópia da máquina).
3. Criar um **branch** no Neon (ou banco vazio) para não sobrescrever produção.
4. `pg_restore --no-owner --no-privileges --clean --if-exists -d "<url do branch>" northstar.dump`
5. Apontar um `.env.local` para o branch, abrir o app e conferir saldos.
6. Apagar `northstar.dump` e a chave do disco.

## 6. Rotinas e verificações

| Rotina | Onde | Falha |
|---|---|---|
| CI (tipos, testes, build) | GitHub Actions, a cada push | E-mail do GitHub |
| Backup | GitHub Actions, domingo 03h | E-mail do GitHub; exportação manual disponível (Fase 5) |
| Liberação da sobra do pai | Vercel Cron, diária 0h–1h | Recalculada ao abrir o app (Fase 3) |
