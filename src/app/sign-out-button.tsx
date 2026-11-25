"use client";

import { authClient } from "./auth-client";
import styles from "./page.module.css";

export function SignOutButton() {
  return (
    <button
      className={styles.signOut}
      type="button"
      onClick={async () => {
        await authClient.signOut();
        window.location.href = "/entrar";
      }}
    >
      Sair
    </button>
  );
}
