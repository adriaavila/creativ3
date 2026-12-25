import { KOMMO, kommoReceipt, MAX_SEATS, usd } from "./pen-variants";

/**
 * Prototipo «Vende» (14 de diciembre de 2026): el mismo producto y el mismo
 * texto aprobado del sitio, con otra piel. Adrián pidió «un prototipo que
 * mejore mucho el UI para salir al mercado y vender», con la skill d3motion-pro
 * como guía: superficies neutras oscuras, un solo acento, radios concéntricos,
 * resortes en vez de curvas genéricas y cada tarjeta viva.
 *
 * Reglas que siguen valiendo: nada de cifras inventadas ni testimonios; las
 * escenas son dibujadas y dicen «Ejemplo»; los únicos precios son US$99 al mes,
 * configuración gratis, 7 días sin tarjeta y 30 días de garantía; hasta 3
 * personas, contando al dueño.
 */

export { KOMMO, kommoReceipt, MAX_SEATS, usd };

export const ALLOK_MONTHLY = 99;

// ── Resortes como curvas de CSS ───────────────────────────────────────────
// La skill pide resortes, nunca `ease`. Para las transiciones de CSS se
// muestrea el mismo resorte de la skill en una función `linear()`, que todos
// los navegadores actuales entienden; lo que sigue al puntero va en JS.

const sprRaw = (p: number) => 1 - Math.exp(-6.5 * p) * (Math.cos(9.86 * p) + (6.5 / 9.86) * Math.sin(9.86 * p));
/** Resorte desde el reposo, ~12 % de rebote, `spring(1) === 1`. */
export const spring = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : sprRaw(p) / sprRaw(1));
const softRaw = (q: number) => 1 - Math.exp(-7 * q) * (1 + 7 * q);
/** Críticamente amortiguado: sin rebote, para fundidos y colores. */
export const soft = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : softRaw(p) / softRaw(1));

/** `linear(0, 0.031, …, 1)`: la curva muestreada para `transition-timing-function`. */
export function cssLinear(fn: (p: number) => number, samples = 40): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) pts.push(String(Math.round(fn(i / samples) * 1000) / 1000));
  return `linear(${pts.join(", ")})`;
}

// ── La cuenta honesta ─────────────────────────────────────────────────────

/** Cuántos clientes al mes pagan allok, si cada uno te deja `value` dólares. */
export function clientsToPay(value: number): number {
  const v = Number.isFinite(value) && value > 0 ? value : 1;
  return Math.max(1, Math.ceil(ALLOK_MONTHLY / v));
}

// ── Texto ─────────────────────────────────────────────────────────────────

export const V_HERO = {
  tag: "Agente de IA para WhatsApp · API oficial de Meta",
  title: "Suéltalo. Está en buenas",
  titleEm: "manos.",
  lead: "Un agente de IA contesta tu WhatsApp, agenda y anota cada venta. Tú entras solo cuando de verdad hace falta.",
  cta: "Empieza gratis, sin tarjeta",
  human: "Habla con un agente",
  fine: ["7 días gratis", "US$99 al mes después", "hasta 3 personas", "30 días de garantía"],
} as const;

/** La isla que cambia entre las dos manos: un mensaje que llega y se resuelve. */
export const V_ISLAND = [
  { id: "llega", icon: "msg", title: "Nuevo mensaje", note: "23:47 · Mamá de Mateo" },
  { id: "escribe", icon: "dots", title: "Tu agente está escribiendo", note: "con tus horarios y precios" },
  { id: "agenda", icon: "cal", title: "Clase agendada", note: "Mateo · sábado 10:00" },
  { id: "avisa", icon: "bell", title: "Te pasó una duda", note: "¿llevar guitarra?" },
] as const;

export type ChatMsg = { from: "cliente" | "agente"; text: string; time: string; voice?: string };

/** Una noche en Escuela Sol (ejemplo): la misma historia de Mateo de la portada. */
export const V_CHAT: readonly ChatMsg[] = [
  { from: "cliente", time: "23:47", text: "Hola! Mi hijo Mateo quiere probar la guitarra. ¿Tienen clase de prueba?" },
  { from: "agente", time: "23:47", text: "¡Hola! Sí, la primera clase es de prueba. Tengo libre el jueves a las 17:00 o el sábado a las 10:00. ¿Cuál le acomoda a Mateo?" },
  { from: "cliente", time: "23:48", text: "", voice: "0:06" },
  { from: "agente", time: "23:48", text: "Listo: Mateo, sábado 10:00, clase de prueba de guitarra. Te llega la confirmación ahora mismo." },
  { from: "cliente", time: "23:48", text: "¿Tiene que llevar su guitarra?" },
  { from: "agente", time: "23:48", text: "Eso lo confirmo con la escuela y te escribo mañana temprano." },
];

export const V_VOICE_TRANSCRIPT = "El sábado a las diez, porfa.";

/** «Cómo decidió»: el rastro de cada respuesta, que el dueño puede leer. */
export const V_TRACE = [
  { at: 1, title: "Entendió la pregunta", body: "Clase de prueba de guitarra, para un niño." },
  { at: 1, title: "Revisó tu agenda", body: "Dos horarios libres esta semana; ninguno choca con tu Google Calendar." },
  { at: 3, title: "Oyó la nota de voz", body: "«El sábado a las diez, porfa.»" },
  { at: 3, title: "Agendó y confirmó", body: "Sábado 10:00. La confirmación salió por WhatsApp." },
  { at: 5, title: "No sabía. No inventó.", body: "Si prestan guitarras no está en lo que le enseñaste: te pasó la conversación." },
] as const;

export const V_FACTS = [
  "API oficial de WhatsApp Business",
  "Nace en pausa: tú lo enciendes",
  "No inventa: te pasa la conversación",
  "Configuración gratis",
  "Mes a mes, sin contrato",
] as const;

export const V_BENTO_HEAD = {
  label: "Lo que hace",
  title: "Todo el trabajo de WhatsApp.",
  titleEm: "Sin mirar el celular.",
} as const;

export const V_STEPS = [
  { n: "01", title: "Tu negocio", body: "Pega tu web o sube chats exportados. Se llena solo y tú lo revisas." },
  { n: "02", title: "Pruébalo", body: "Escríbele como si fueras un cliente. Nada sale a WhatsApp todavía." },
  { n: "03", title: "Conecta WhatsApp", body: "Tu número de siempre, por la API oficial de Meta." },
  { n: "04", title: "Actívalo", body: "Elige cuándo contesta: todo el día o cuando no atiendes tú." },
] as const;

export const V_PRICE = {
  label: "Precio",
  title: "Un precio. Sin créditos.",
  titleEm: "Sin letra chica.",
  includes: [
    "El agente de IA, contestando todo el día",
    "Tu número de WhatsApp de siempre",
    "Una bandeja para hasta 3 personas",
    "Agenda, confirmaciones y Google Calendar",
    "Tus ventas en etapas y el resumen de las 19:00",
    "La configuración, gratis",
  ],
} as const;

export const V_FAQS = [
  { q: "¿Tengo que cambiar de número?", a: "No. Usas tu número de WhatsApp de siempre, conectado por la API oficial de Meta." },
  { q: "¿Y si el agente no sabe algo?", a: "No lo inventa. Le dice al cliente que lo confirma con tu equipo, te pasa la conversación y te avisa al celular." },
  { q: "¿Cuánto cuesta?", a: "US$99 al mes con hasta 3 personas de tu equipo, y la configuración gratis. Los primeros 7 días son gratis y sin tarjeta." },
  { q: "¿Hay contrato?", a: "No. Pagas mes a mes, cancelas cuando quieras y tienes 30 días de garantía." },
  { q: "¿Mi equipo también puede contestar?", a: "Sí. Hasta 3 personas, contándote a ti, entran a la misma bandeja, y el agente se hace a un lado cuando una persona toma la conversación." },
] as const;
