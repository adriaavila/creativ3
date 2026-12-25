import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

/**
 * El procesador de la cola contra una base de mentira en memoria: guarda las
 * filas de la cola y una conexión, y entiende sólo las consultas de estas
 * pruebas. El SQL de verdad se prueba con `pnpm check:meta-webhook-db`.
 */
type Row = { id: number; payload: unknown; status: string; attempts: number; receivedAt: Date; due: number };

let rows: Row[] = [];
let connection = { status: "connected", connectedAt: new Date(0) };

function eventOf(row: Row) {
  return (row.payload as ReturnType<typeof payload>).entry[0]!.changes[0]!.value;
}

async function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  const query = strings.join("?");
  const byId = (id: unknown) => rows.find((row) => row.id === id)!;

  if (query.includes("FOR UPDATE SKIP LOCKED")) {
    const claimed = rows
      .filter((row) => (row.status === "pending" || row.status === "failed") && row.due <= Date.now() && row.attempts < 10)
      .slice(0, values[0] as number);
    return claimed.map((row) => {
      row.status = "processing";
      row.attempts += 1;
      return { id: row.id, event_key: `key-${row.id}`, payload: row.payload, status: row.status, attempts: row.attempts, received_at: row.receivedAt };
    });
  }
  if (query.includes("SET status = 'processed'")) byId(values[0]).status = "processed";
  else if (query.includes("SET status = 'failed'")) Object.assign(byId(values[2]), { status: "failed", due: Date.parse(values[1] as string) });
  else if (query.includes("SET status = 'pending'")) {
    const row = byId(values[1]);
    Object.assign(row, { status: "pending", attempts: row.attempts - 1, due: Date.parse(values[0] as string) });
  } else if (query.includes("jsonb_path_exists")) {
    return rows.map((row) => ({
      id: row.id,
      info: eventOf(row).disconnection_info ?? null,
      sent: row.status === "processed",
      open: row.status !== "processed" && row.attempts < 10,
    }));
  } else if (query.includes("UPDATE whatsapp_connections")) {
    const asOf = query.includes("connected_at <=") ? Date.parse(values[2] as string) : Infinity;
    if (connection.connectedAt.getTime() <= asOf) connection.status = values[0] as string;
  }
  return [];
}

require.cache[require.resolve("@neondatabase/serverless")] = {
  exports: { neon: () => sql },
} as unknown as NodeJS.Module;

function payload(event: string, reason?: string) {
  const value = {
    event,
    waba_info: { waba_id: "100000000000001" },
    ...(reason ? { disconnection_info: { reason, initiated_by: "USER" } } : {}),
  };
  return {
    object: "whatsapp_business_account",
    entry: [{ id: "900000000000001", time: Math.floor(Date.now() / 1000), changes: [{ field: "account_update", value }] }],
  };
}

/** Las dos filas con que Meta cuenta una desconexión, y un Telegram que se puede romper. */
async function setup(t: TestContext) {
  const sent: string[] = [];
  const telegram = { ok: true };
  const env = { ...process.env };
  t.after(() => {
    process.env = env;
  });
  process.env.DATABASE_URL = "postgres://memoria";
  process.env.TELEGRAM_BOT_TOKEN = "1:prueba";
  process.env.TELEGRAM_HOME_CHANNEL = "1";
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    if (!telegram.ok) return new Response("{}", { status: 401 });
    sent.push(JSON.parse(String(init.body)).text);
    return new Response("{}");
  });
  // La espera al evento hermano no hace falta aquí.
  t.mock.method(globalThis, "setTimeout", (done: () => void) => void done());
  for (const method of ["info", "warn", "error"] as const) t.mock.method(console, method, () => {});

  connection = { status: "connected", connectedAt: new Date(Date.now() - 60_000) };
  rows = [payload("PARTNER_REMOVED", "BUSINESS_DOWNGRADE"), payload("PARTNER_APP_UNINSTALLED")].map((body, i) => ({
    id: i + 1, payload: body, status: "pending", attempts: 0, receivedAt: new Date(), due: 0,
  }));
  const { processMetaWebhookQueue } = await import("./webhook-processor");
  /** Un drenado con los reintentos ya vencidos. */
  const drain = async (limit = 5) => {
    for (const row of rows) row.due = 0;
    await processMetaWebhookQueue(limit);
  };
  return { sent, telegram, drain, processMetaWebhookQueue };
}

test("con Telegram bien, una desconexión avisa una vez", async (t) => {
  const { sent, drain } = await setup(t);
  await drain();
  await drain();
  assert.equal(sent.length, 1);
  assert.equal(connection.status, "disconnected");
});

test("las dos filas procesadas a la vez avisan una vez", async (t) => {
  const { sent, drain, processMetaWebhookQueue } = await setup(t);
  await Promise.all([processMetaWebhookQueue(1), processMetaWebhookQueue(1)]);
  await drain();
  assert.equal(sent.length, 1);
  assert.deepEqual(rows.map((row) => row.status), ["processed", "processed"]);
});

test("un reintento no desconecta un número que ya se volvió a conectar", async (t) => {
  const { telegram, drain } = await setup(t);
  telegram.ok = false;
  await drain();
  assert.equal(connection.status, "disconnected");
  connection = { status: "connected", connectedAt: new Date(Date.now() + 1000) };
  telegram.ok = true;
  await drain();
  assert.equal(connection.status, "connected");
});

test("si la primera fila agota sus intentos, la hermana no se pierde con ella", async (t) => {
  const { sent, telegram, drain } = await setup(t);
  telegram.ok = false;
  for (let i = 0; i < 12; i++) await drain();
  assert.equal(rows[0]!.attempts, 10);
  telegram.ok = true;
  await drain();
  await drain();
  assert.equal(sent.length, 1);
});
