import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { haveIBeenPwned } from "better-auth/plugins/haveibeenpwned";
import { twoFactor } from "better-auth/plugins/two-factor";
import { db } from "@/infra/db/client";
import * as schema from "@/infra/db/schema";

const DAY = 60 * 60 * 24;

/**
 * Autenticação (D31, D34, D35, D43 — docs/07 §4).
 * - E-mail e senha, mínimo de 12 caracteres, checagem de senhas vazadas (HIBP, só prefixo do hash).
 * - Cadastro FECHADO por padrão: app de uma usuária só. Para criar a conta,
 *   defina ALLOW_SIGNUP=true temporariamente e remova depois.
 * - 2FA TOTP com códigos de recuperação; dispositivo confiável por 30 dias.
 * - Sessão expira após 30 dias sem uso e é renovada a cada dia de uso.
 * - Limite de tentativas guardado no banco (funciona entre instâncias serverless).
 */
function createAuth() {
  return betterAuth({
    appName: "Northstar",
    database: drizzleAdapter(db(), {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
        twoFactor: schema.twoFactor,
        rateLimit: schema.rateLimit,
      },
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: process.env.ALLOW_SIGNUP !== "true",
      minPasswordLength: 12,
      maxPasswordLength: 128,
      autoSignIn: true,
      revokeSessionsOnPasswordReset: true,
    },
    session: {
      expiresIn: 30 * DAY,
      updateAge: 1 * DAY,
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 60,
      customRules: {
        "/sign-in/email": { window: 15 * 60, max: 5 },
        "/two-factor/verify-totp": { window: 15 * 60, max: 5 },
        "/two-factor/verify-backup-code": { window: 15 * 60, max: 5 },
        "/sign-up/email": { window: 60 * 60, max: 3 },
      },
    },
    telemetry: { enabled: false },
    plugins: [
      twoFactor({
        issuer: "Northstar",
        trustDeviceMaxAge: 30 * DAY,
        accountLockout: { enabled: true, maxFailedAttempts: 5, durationSeconds: 15 * 60 },
      }),
      haveIBeenPwned(),
      nextCookies(),
    ],
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

export function auth() {
  instance ??= createAuth();
  return instance;
}
