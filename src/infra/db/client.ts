import "server-only";
import { Pool } from "@neondatabase/serverless";
import { drizzle, type NeonDatabase } from "drizzle-orm/neon-serverless";
import * as schema from "./schema";

/**
 * Driver WebSocket (Pool) do Neon: suporta transações interativas, necessárias
 * para os eventos de partidas dobradas (Σ = 0 verificado no commit, docs/06).
 * Criado sob demanda para que o build não exija DATABASE_URL.
 */
let instance: NeonDatabase<typeof schema> | undefined;

export function db(): NeonDatabase<typeof schema> {
  if (!instance) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL não configurada");
    instance = drizzle({ client: new Pool({ connectionString: url }), schema });
  }
  return instance;
}
