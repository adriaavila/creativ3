import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import type { Inscripcion } from "./mide-tu-negocio";

let sqlClient: NeonQueryFunction<false, false> | null = null;

function getSql() {
  if (!process.env.DATABASE_URL) return null;
  if (!sqlClient) sqlClient = neon(process.env.DATABASE_URL);
  return sqlClient;
}

let ensured = false;

/** El DDL es idempotente y corre con la primera inscripción. */
async function ensureTable(sql: NeonQueryFunction<false, false>) {
  if (ensured) return;
  await sql`
    CREATE TABLE IF NOT EXISTS medicion_inscripcion (
      id bigserial PRIMARY KEY,
      created_at timestamptz NOT NULL DEFAULT now(),
      negocio text NOT NULL,
      ciudad text NOT NULL,
      whatsapp text NOT NULL,
      email text NOT NULL DEFAULT '',
      permiso_at timestamptz NOT NULL DEFAULT now(),
      status text NOT NULL DEFAULT 'pendiente'
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS medicion_inscripcion_created_idx ON medicion_inscripcion (created_at DESC)`;
  ensured = true;
}

/** `false` si no hay base: la ruta lo cuenta como no guardado, no como error. */
export async function saveInscripcion(d: Inscripcion): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  await ensureTable(sql);
  await sql`
    INSERT INTO medicion_inscripcion (negocio, ciudad, whatsapp, email)
    VALUES (${d.negocio}, ${d.ciudad}, ${d.whatsapp}, ${d.email})
  `;
  return true;
}
