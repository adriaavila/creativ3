import type { WhatsAppNormalizedEvent } from "@/lib/whatsapp-provider";

/**
 * Los account_update que le importan a Adrian. Todos los CRM comparten la app
 * de Meta de allok y su único webhook a nivel de app es allok.fun, así que acá
 * llegan las desconexiones y altas de números que ningún CRM ve.
 */
export type AccountUpdateAlert =
  | { kind: "disconnected"; wabaId: string; reason: string }
  | { kind: "partner_added"; wabaId: string };

/** Lo que allok.fun sabe del WABA: quién lo tiene (CRM o cliente), si lo tiene. */
export type WabaOwner = { owner: string | null } | null;

/**
 * Cuánto espera un PARTNER_ADDED antes de concluir que nadie guardó el número.
 * ponytail: 4 min caben en una sola invocación de Vercel (300 s), y el código
 * de Embedded Signup se canjea en segundos. Si un CRM llega a tardar más, subir
 * esto exige un reloj afuera (el drenado de n8n está estacionado).
 */
export const PARTNER_ADDED_GRACE_MS = 4 * 60_000;

/** Una conexión guardada desde este margen antes del PARTNER_ADDED cuenta como esta alta. */
export const PARTNER_ADDED_MATCH_MS = 15 * 60_000;

/** Hasta cuándo dejar el evento en la cola: un PARTNER_ADDED antes de su plazo. Null = ya toca. */
export function deferUntil(alerts: AccountUpdateAlert[], receivedAt: Date, now = Date.now()): Date | null {
  const due = receivedAt.getTime() + PARTNER_ADDED_GRACE_MS;
  return alerts.some((alert) => alert.kind === "partner_added") && now < due ? new Date(due) : null;
}

/** True si el payload trae un PARTNER_ADDED: la invocación que lo recibió es la que espera a revisarlo. */
export function hasPartnerAdded(normalized: WhatsAppNormalizedEvent[]): boolean {
  return normalized.some((event) => classifyAccountUpdate(event)?.kind === "partner_added");
}

/**
 * Meta avisa una sola desconexión con dos eventos (PARTNER_APP_UNINSTALLED y
 * PARTNER_REMOVED, en el mismo segundo) y sólo uno trae el motivo. Dentro de
 * este margen son el mismo hecho: se avisa una vez.
 */
export const REPEAT_WINDOW_MS = 10 * 60_000;

const DISCONNECTS = new Set(["PARTNER_REMOVED", "PARTNER_APP_UNINSTALLED"]);

/** Lo que se espera al evento hermano antes de avisar una desconexión sin motivo. */
export const SIBLING_WAIT_MS = 5_000;

/** True si el aviso no trae motivo de Meta: el evento hermano puede estar por llegar. */
export function lacksReason(alert: AccountUpdateAlert): boolean {
  return alert.kind === "disconnected" && DISCONNECTS.has(alert.reason);
}

/** Los eventos de Meta que cuentan como el mismo aviso. */
export function sameAlertEvents(alert: AccountUpdateAlert): string[] {
  return alert.kind === "disconnected" ? [...DISCONNECTS] : ["PARTNER_ADDED"];
}

/** Una fila de la cola que habla del mismo aviso, con el motivo si lo trae. */
export type QueuedAlert = { id: number; reason?: string; initiatedBy?: string; sent: boolean; open: boolean };

function disconnectReason(reason: string, initiatedBy?: string) {
  return [reason, initiatedBy && `lo inició ${initiatedBy}`].filter(Boolean).join(", ");
}

/**
 * Null si otra fila de la cola ya avisó de esto. "wait" si una anterior todavía
 * puede avisar: esta fila vuelve a la cola, y si la otra agota sus intentos,
 * avisa esta. Si no, el aviso, con el motivo tomado de la fila hermana cuando la
 * propia no lo trae.
 */
export function collapseRepeated(
  alert: AccountUpdateAlert,
  id: number,
  queued: QueuedAlert[],
): AccountUpdateAlert | "wait" | null {
  const others = queued.filter((row) => row.id !== id);
  if (others.some((row) => row.sent)) return null;
  if (others.some((row) => row.id < id && row.open)) return "wait";
  const detail = queued.find((row) => row.reason);
  if (alert.kind !== "disconnected" || !detail?.reason) return alert;
  return { ...alert, reason: disconnectReason(detail.reason, detail.initiatedBy) };
}

export function classifyAccountUpdate(event: WhatsAppNormalizedEvent): AccountUpdateAlert | null {
  if (event.type !== "connection.updated" || !event.wabaId) return null;
  if (DISCONNECTS.has(event.update)) {
    const reason = event.reason ? disconnectReason(event.reason, event.initiatedBy) : event.update;
    return { kind: "disconnected", wabaId: event.wabaId, reason };
  }
  if (event.update === "PARTNER_ADDED") return { kind: "partner_added", wabaId: event.wabaId };
  return null;
}

/** El texto del aviso, o null si no hay nada que avisar. */
export function accountUpdateAlertText(alert: AccountUpdateAlert, known: WabaOwner): string | null {
  if (alert.kind === "disconnected") {
    const owner = known?.owner ? `CRM: ${known.owner}.` : "allok.fun no sabe qué CRM lo tiene.";
    return `Meta desconectó el WABA ${alert.wabaId} (${alert.reason}). ${owner}`;
  }
  // allok.fun guardó el número: el alta terminó bien.
  if (known) return null;
  return [
    `Alguien terminó la coexistencia del WABA ${alert.wabaId} pero ningún CRM recibió el código; que repita la conexión desde el CRM.`,
    "allok.fun sólo ve sus propias conexiones: si el número ya aparece en el CRM, ignora este aviso.",
  ].join("\n");
}
