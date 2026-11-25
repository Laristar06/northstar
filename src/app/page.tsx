import { Star } from "@/components/star";
import { requireUser } from "@/server/session";
import styles from "./page.module.css";
import { SignOutButton } from "./sign-out-button";

export default async function Home() {
  // Exige sessão com 2FA; também torna a página dinâmica (nonce da CSP).
  const user = await requireUser();
  return (
    <main className={styles.main}>
      <div className={styles.brand}>
        <Star size={32} />
        <h1 className={styles.title}>Northstar</h1>
        <p className={styles.subtitle}>Olá, {user.name}. Fase 0 — fundação concluída.</p>
        <SignOutButton />
      </div>
    </main>
  );
}
