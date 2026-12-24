import { whatsappUrl } from "./contact";
import { CRM_APP_URL } from "./crm-app";
import type { GlyphId } from "./pen-linea";

/**
 * Lo que cuenta la portada. El 6 de diciembre de 2026 Adrián pidió una web de
 * producto, en español y «que venda», sobre el sistema de «I never lift the
 * pen». El 8 la reenfocó: «implementaciones a medida de agentes y sistemas
 * para tu negocio», sin hablar de recepcionista ni de pacientes, con una voz
 * más honda. Reglas de la casa: cada frase dice solo lo que ya funciona, sin
 * métricas ni testimonios, y solo se publica el precio que él decidió (el
 * agente, US$99). Cuadra no se usa en producción y no aparece.
 */

export const REGISTER_URL = `${CRM_APP_URL}/register?utm_source=web&utm_medium=portada`;
export const TALK_URL = whatsappUrl("Hola, Adrián. Vengo de allok.fun. Lo que más se repite en mi negocio es: ");

/** Lo que alguien se lleva antes de bajar: cómo empieza, sobre qué se construye y quién lo cuida. */
export const OFFER = ["Diagnóstico gratis", "Construido sobre tu operación real", "Lo cuido contigo después"] as const;

export type Proof = {
  id: string;
  /** De quién es y dónde. */
  label: string;
  /** El problema, en la voz del dueño: lo que la línea tacha. */
  before: string;
  /** Lo que cambió: lo que la línea subraya. */
  after: string;
  body: string;
  glyph: GlyphId;
  image?: { src: string; alt: string; phone: boolean };
  link?: { text: string; href: string };
};

/**
 * La prueba: sistemas que ya trabajan. Dos de clientes y el producto propio.
 * Son las mismas historias de `historias.ts`, en español.
 */
export const PROOFS: Proof[] = [
  {
    id: "samer",
    label: "Cliente · Constructora en Tarija, Bolivia",
    before: "Cada comprador pregunta lo mismo por WhatsApp: cuánto cuesta, de cuánto es el lote, cuándo se entrega.",
    after: "Lo que preguntan los compradores, respondido en el sitio.",
    body: "Cada casa se filtra por lote, precio y fecha de entrega, y se recorre con las imágenes oficiales del proyecto. Quien quiere verla agenda la visita por WhatsApp, con el mensaje ya escrito.",
    glyph: "house",
    image: { src: "/projects/samer/01-desktop.jpg", alt: "El sitio de SAMER: el condominio Santorini en Tarija, con su próxima entrega y el botón para agendar una visita", phone: false },
    link: { text: "Abrir desamer.com", href: "https://desamer.com" },
  },
  {
    id: "mistica",
    label: "Cliente · Escuela de natación",
    before: "Clases, asistencia y pagos viven en lugares distintos. Saber quién debe qué es una tarde de revisar listas.",
    after: "Quién vino y quién debe, en una sola pantalla.",
    body: "Los instructores pasan asistencia por clase desde el celular, cada cobro tiene su fecha de vencimiento y lo pendiente se ve de un vistazo.",
    glyph: "lanes",
    image: { src: "/projects/mistica/cobros-sin-nombres.png", alt: "Los cobros de Mística en el celular: cada inscripción y mensualidad con su vencimiento", phone: true },
  },
  {
    id: "agente",
    label: "Producto propio · Agente de WhatsApp",
    before: "Escriben a las once de la noche preguntando precios, y nadie contesta hasta la mañana.",
    after: "Tu WhatsApp contesta y agenda, aunque estés cerrado.",
    body: "Aprende tus precios y tu forma de contestar de tus propios chats, entiende audios y fotos, responde y agenda. Cuando hace falta una persona, te avisa al celular. Y no le contesta a nadie hasta que tú lo enciendes.",
    glyph: "bubble",
  },
];

/** Lo que se puede pedir. Cada renglón nombra cosas que ya están hechas y funcionando. */
export const BUILDS = [
  {
    title: "Agentes que atienden",
    body: "Contestan por WhatsApp con tus precios y tus reglas, entienden notas de voz y fotos, agendan y le pasan la conversación a una persona cuando hace falta.",
  },
  {
    title: "Sistemas que ordenan",
    body: "Cobros, asistencia, clientes y seguimiento en un solo lugar, hechos para usarse desde el celular por la gente que hace el trabajo.",
  },
  {
    title: "Sitios que responden",
    body: "Tu oferta se filtra y se entiende sola, y la visita o la compra quedan a un mensaje de distancia.",
  },
  {
    title: "Lo que ya usas, conectado",
    body: "WhatsApp, Google Calendar, tus anuncios de Meta, los pagos y el correo hablan entre sí, sin que nadie copie y pegue.",
  },
] as const;

/** Es una secuencia de verdad: por eso va numerada. */
export const STEPS = [
  { title: "Me cuentas qué se repite", body: "Una conversación, gratis. Sales sabiendo dónde se te va el tiempo y qué conviene resolver primero." },
  { title: "Lo construyo sobre tu operación", body: "Con tus precios, tus reglas y las herramientas que ya usas. Ves avances funcionando, no presentaciones." },
  { title: "Queda andando y lo cuido", body: "Lo enciendes tú cuando te convence. Después lo opero contigo y lo ajusto cuando tu negocio cambia." },
] as const;

/**
 * Contra quién se elige: un CRM que se cobra por usuario, como Kommo. Cada fila
 * tacha cómo se compra la herramienta y dice cómo se compra allok. Solo hechos
 * que Kommo publica (kommo.com/blog/kommo-pricing y support.kommo.com,
 * consultados el 8 de diciembre de 2026); revisarlos si Kommo cambia sus planes.
 */
export const VERSUS_SOURCE = { label: "Planes publicados por Kommo, diciembre de 2026", href: "https://www.kommo.com/blog/kommo-pricing/" } as const;
export const VERSUS = [
  { topic: "Quién lo arma", tool: "Tú, o un partner al que le pagas aparte.", allok: "Yo. La configuración es gratis." },
  { topic: "Cómo se paga", tool: "Por cada usuario, y por periodos de seis meses.", allok: "Un solo precio para tu equipo, mes a mes." },
  { topic: "El agente de IA", tool: "No viene en el plan de entrada, y cada respuesta gasta créditos.", allok: "Incluido. No te cobro por respuesta." },
  { topic: "Lo que recibes", tool: "Un tablero que tienes que aprender a usar.", allok: "Un sistema hecho con tu forma de trabajar, que cuido contigo." },
] as const;

/** Dos puertas. Solo la primera tiene precio público: es el que Adrián decidió el 4 de diciembre. */
export const READY = ["Configuración gratis, la hago yo", "7 días de prueba, sin tarjeta", "Garantía de 30 días", "Tu número de siempre"] as const;
export const CUSTOM = ["Empieza con un diagnóstico gratis", "Sabes el precio antes de que empiece", "Hecho con tu forma de trabajar", "Operación y ajustes después de entregar"] as const;

export const FAQS = [
  {
    q: "¿Qué puedes construir?",
    a: "Agentes de IA que atienden a tus clientes, sistemas internos para cobrar, agendar y dar seguimiento, sitios que venden solos y las conexiones entre las herramientas que ya usas. Si es trabajo que se repite, casi siempre se puede.",
  },
  {
    q: "¿Tengo que cambiar lo que ya uso?",
    a: "No. Parto de lo que ya tienes: tu número de WhatsApp, tu calendario, tus listas. El sistema se adapta a tu forma de trabajar, no al revés.",
  },
  {
    q: "¿Un agente va a inventar respuestas?",
    a: "No. Contesta solo con lo que tú le cargas de tu negocio: precios, servicios, horarios. Lo que no está ahí no lo inventa; le dice al cliente que lo confirma con tu equipo.",
  },
  {
    q: "¿Empieza a actuar solo apenas lo conecto?",
    a: "No. Nace en pausa: lo pruebas escribiéndole como si fueras un cliente y lo enciendes tú cuando te guste cómo responde.",
  },
  {
    q: "¿Y después de entregarlo?",
    a: "No desaparezco. Lo opero contigo, reviso cómo se está usando y lo ajusto cuando tu negocio cambia.",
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
export function registerWithDemo(slug: string, businessName: string, campaign?: string): string {
  const url = new URL(`${CRM_APP_URL}/register`);
  url.searchParams.set("ref", `demo:${slug}`);
  url.searchParams.set("utm_source", "web");
  // Desde una variante de /prototipos, el registro dice cuál: así se sabe qué página vendió.
  url.searchParams.set("utm_medium", campaign ? "demo_landing" : "demo_portada");
  if (campaign) url.searchParams.set("utm_campaign", campaign);
  url.searchParams.set("landing", campaign ? `/prototipos/${campaign}` : "/");
  url.searchParams.set("demo", slug);
  url.searchParams.set("negocio", businessName);
  return url.toString();
}
