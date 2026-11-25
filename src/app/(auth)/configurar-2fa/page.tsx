import { redirect } from "next/navigation";
import { getSession } from "@/server/session";
import { Brand } from "../brand";
import styles from "../auth.module.css";
import { SetupTwoFactor } from "./setup-two-factor";

export const metadata = { title: "Verificação em duas etapas · Northstar" };

export default async function SetupTwoFactorPage({
  searchParams,
}: {
  searchParams: Promise<{ recuperacao?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/entrar");
  const { recuperacao } = await searchParams;
  const recovering = recuperacao === "1";
  if (session.user.twoFactorEnabled && !recovering) redirect("/");

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="2fa-titulo">
        <Brand />
        <h1 id="2fa-titulo" className={styles.title}>
          {recovering ? "Configurar o 2FA de novo" : "Verificação em duas etapas"}
        </h1>
        <SetupTwoFactor alreadyEnabled={Boolean(session.user.twoFactorEnabled)} />
      </section>
    </main>
  );
}
