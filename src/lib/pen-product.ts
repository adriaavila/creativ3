import { whatsappUrl } from "./contact";
import { CRM_APP_URL } from "./crm-app";
import type { GlyphId } from "./pen-linea";

/**
 * Lo que cuenta la portada desde el 6 de diciembre de 2026: allok, el
 * recepcionista con IA para el WhatsApp de una clínica. Adrián pidió una web
 * de producto, en español y «que venda», sobre el sistema de «I never lift the
 * pen». Regla de la casa: cada frase dice solo lo que el producto hace hoy
 * (vocero-crm) y la oferta que él decidió el 4 de diciembre. Sin métricas ni
 * testimonios inventados.
 */

export const REGISTER_URL = `${CRM_APP_URL}/register?utm_source=web&utm_medium=portada`;
export const TALK_URL = whatsappUrl("Hola, Adrián. Vengo de allok.fun. Quiero un agente de WhatsApp para mi clínica.");

/** La oferta, en tres líneas cortas: precio, puesta en marcha y garantía. */
export const OFFER = ["US$99 al mes", "Configuración gratis", "Garantía de 30 días"] as const;

/** La conversación de la portada. Es un ejemplo y la página lo dice: la clínica no existe. */
export const HERO_CHAT = [
  { from: "patient", text: "Hola, ¿cuánto cuesta la depilación láser? ¿Tienen hora esta semana?" },
  { from: "agent", text: "¡Hola! La depilación láser va desde $45 la sesión y la valoración es gratis. Tengo el jueves a las 4:00 p. m. o el viernes a las 10:30 a. m. ¿Cuál te queda mejor?" },
  { from: "patient", text: "El jueves, porfa." },
  { from: "agent", text: "Listo, quedaste agendada para el jueves a las 4:00 p. m. ¿A nombre de quién dejo la cita?" },
] as const;

export type Moment = {
  /** Lo que el negocio contesta hoy: la línea lo tacha. */
  before: string;
  /** Lo que pasa con allok: la línea lo subraya. */
  after: string;
  body: string;
  glyph: GlyphId;
};

/**
 * Cada uno es algo que la app hace hoy: contestar con lo cargado sin inventar,
 * agenda con Google Calendar, oír y ver, aprender de chats exportados,
 * traspaso con aviso al celular y resumen de las 19:00.
 */
export const MOMENTS: Moment[] = [
  {
    before: "«Vi tu mensaje esta mañana, perdón. ¿Todavía te interesa?»",
    after: "Contestado a las 11:47 p. m., con tu precio.",
    body: "Responde en segundos con los servicios, precios y horarios que tú le das. Lo que no sabe no lo inventa: lo dice y le pasa la pregunta a tu equipo.",
    glyph: "bubble",
  },
  {
    before: "«Déjame revisar la agenda y te confirmo.»",
    after: "Agendado para el jueves a las 4:00.",
    body: "Ofrece los horarios libres, toma la cita y mira tu Google Calendar para no cruzarse con nada.",
    glyph: "clock",
  },
  {
    before: "«Ahorita no puedo escuchar audios.»",
    after: "Escucha la nota de voz y mira la foto.",
    body: "Tus pacientes mandan audios y fotos. Los entiende antes de contestar, igual que harías tú.",
    glyph: "inbox",
  },
  {
    before: "«¿Y quién le va a enseñar todos nuestros precios?»",
    after: "Aprende de dos o tres chats que ya tuviste.",
    body: "Exportas conversaciones reales de WhatsApp y de ahí saca tus precios, lo que siempre te preguntan y tu forma de contestar.",
    glyph: "document",
  },
  {
    before: "«¿Y si es algo que solo yo puedo resolver?»",
    after: "Se hace a un lado y te vibra el celular.",
    body: "Cuando hace falta una persona, te pasa la conversación con un aviso. Tú sigues desde donde quedó.",
    glyph: "bolt",
  },
  {
    before: "«¿Cómo nos fue hoy?»",
    after: "A las 7 p. m. te cuenta qué trajo el día.",
    body: "Un resumen diario: quién escribió, qué citas se agendaron y cuánto valen para ti.",
    glyph: "receipt",
  },
];

/** Es una secuencia de verdad: por eso va numerada. */
export const STEPS = [
  { title: "Lo pruebas aquí", body: "Pegas tu web y le escribes a tu agente como si fueras un paciente. Sin cuenta y sin tarjeta." },
  { title: "Lo dejo andando en tu número", body: "Conecto el número que ya usas por la vía oficial de Meta y cargo tus precios, tus horarios y tu forma de contestar. Gratis." },
  { title: "Lo enciendes tú", body: "Nace en pausa. Lo pruebas, y cuando te guste cómo responde lo pones a atender. Se pausa igual de fácil." },
] as const;

export const INCLUDED = [
  "Yo lo configuro por ti, gratis",
  "7 días de prueba, sin tarjeta",
  "Garantía de 30 días",
  "Tu número de siempre",
  "Cancelas cuando quieras",
] as const;

/** Las dudas antes de pagar. Mismas respuestas que /agente-whatsapp: si cambia la app, cambian las dos. */
export const FAQS = [
  {
    q: "¿Tengo que cambiar de número?",
    a: "No. Conectas el número que ya usas, por la vía oficial de Meta. Si lo tienes en la app de WhatsApp Business, la sigues usando en tu celular como siempre.",
  },
  {
    q: "¿Va a inventar respuestas?",
    a: "No. Contesta solo con lo que tú le cargas de tu clínica: precios, servicios, horarios. Lo que no está ahí no lo inventa; le dice al paciente que lo confirma con tu equipo.",
  },
  {
    q: "¿Empieza a contestar apenas lo conecto?",
    a: "No. Nace en pausa: lo pruebas escribiéndole como si fueras un paciente y lo enciendes tú cuando te guste cómo responde.",
  },
  {
    q: "¿Quién paga los mensajes de WhatsApp?",
    a: "La cuenta de WhatsApp queda a nombre de tu clínica y Meta te cobra el consumo directo, a su tarifa. allok cobra solo la mensualidad fija, no tus conversaciones.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. Cancelas tú mismo desde Facturación, sin llamar a nadie, y tu plan sigue activo hasta el final del periodo que ya pagaste.",
  },
] as const;

/** «clinica-aurora.com» → «Clinica Aurora»: el nombre con el que nace la demo si el dueño solo pega su web. */
export function nameFromWebsite(input: string): string {
  const host = input.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0] ?? "";
  const label = host.split(".")[0] ?? "";
  const words = label.split(/[-_]+/).filter(Boolean);
  if (words.length === 0) return "";
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ").slice(0, 80);
}

/** El registro del CRM con la demo puesta: la cuenta nace sabiendo lo que la demo aprendió. */
export function registerWithDemo(slug: string, businessName: string): string {
  const url = new URL(`${CRM_APP_URL}/register`);
  url.searchParams.set("ref", `demo:${slug}`);
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "demo_portada");
  url.searchParams.set("landing", "/");
  url.searchParams.set("demo", slug);
  url.searchParams.set("negocio", businessName);
  return url.toString();
}
