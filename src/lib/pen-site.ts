import { whatsappUrl } from "./contact";
import { CRM_APP_URL } from "./crm-app";

/**
 * El sitio de producto de allok: la portada, /precio y /alternativa-a/kommo
 * (9 de diciembre de 2026).
 *
 * Adrián eligió «La factura» y pidió, con sentry.io/welcome de inspiración, un
 * sitio de producto completo y AI-native, con las manos de vuelta en la portada;
 * su trabajo freelance se va a otra web. Vio el prototipo y dijo «me gusta,
 * constrúyelo». Aquí vive el texto del sitio y su mapa.
 *
 * Reglas del texto: nada de cifras inventadas ni testimonios; los cuadros de
 * producto están dibujados (nunca capturas del CRM) y dicen «Ejemplo»; los
 * únicos precios son los que Adrián decidió (US$99 al mes, configuración
 * gratis, 7 días sin tarjeta, 30 días de garantía).
 */

export const SITE_CAMPAIGN = "portada";
export const SITE_REGISTER = `${CRM_APP_URL}/register?utm_source=web&utm_medium=landing&utm_campaign=${SITE_CAMPAIGN}`;
export const SITE_AGENT_CONTACT = whatsappUrl("Hola, vengo de allok.fun. Quiero probar el agente de WhatsApp para mi negocio.");

/** Donde vive el sitio del agente. */
export const PRODUCT_PATH = "/agente-whatsapp";

export const HERO = {
  reply: "Te toca.",
  hint: "Toca las manos",
  title: "Un agente de IA contesta tu WhatsApp",
  titleEm: "y agenda.",
  lead: "Contesta con los datos de tu negocio y anota cada venta. Tú entras solo cuando hace falta una persona.",
  cta: "Empieza gratis, sin tarjeta",
  human: "Habla con un agente",
  note: "Con la API oficial de WhatsApp Business",
} as const;

export type Moment = { id: string; word: string; title: string; body: string };

export const MOMENTS_HEAD = {
  sub: "Mientras atiendes a otro cliente, manejas o duermes.",
} as const;

/** «Catch it. Fix it. Move on.», en allok: tres momentos de un día con el agente. */
export const MOMENTS_SITE: readonly Moment[] = [
  {
    id: "contesta",
    word: "Contesta.",
    title: "Son las 23:47. La escuela ya cerró.",
    body: "La mamá de Mateo escribe por WhatsApp. Quiere saber si su hijo puede probar la guitarra.",
  },
  {
    id: "agenda",
    word: "Agenda.",
    title: "A las 23:48, Mateo ya tiene clase.",
    body: "El agente ofrece dos horarios libres. Su mamá elige uno y recibe la confirmación.",
  },
  {
    id: "avisa",
    word: "Te avisa.",
    title: "A la mañana siguiente, te toca a ti.",
    body: "Por la mañana, abres WhatsApp. Mateo ya tiene su lugar. Su mamá solo necesita saber si tiene que llevar una guitarra.",
  },
];

export const FACTURA = {
  title: "¿CRM con IA? Más bien CRM con",
  titleEm: "créditos.",
  sub: "Kommo cobra por persona y por seis meses adelantados, y cada respuesta de su IA gasta créditos. allok cuesta US$99 al mes con hasta 3 personas de tu equipo y las respuestas del agente incluidas.",
} as const;

export const FEATURES_HEAD = {
  title: "¿Cómo supo qué",
  titleEm: "contestar?",
  sub: "La escuela le enseñó sus horarios y sus clases. Tú le enseñas tus servicios, tus precios y cuándo pasarte una conversación.",
} as const;

export type Feature = { id: string; title: string; body: string; link: { label: string; href: string } };

/** El recorrido del producto: un cuadro dibujado y una frase por cosa que hace. */
export const FEATURES: readonly Feature[] = [
  {
    id: "agente",
    title: "No leíste los 40 mensajes. Tu agente sí.",
    body: "Contesta con tus precios, tus horarios y tus servicios. Oye las notas de voz y mira las fotos. Lo que no sabe no lo inventa: te pasa la conversación.",
    link: { label: "Escríbele como cliente", href: "#tu-demo" },
  },
  {
    id: "tono",
    title: "Habla como tú, porque leyó cómo hablas.",
    body: "Subes chats exportados de WhatsApp y aprende tus precios, tus respuestas y tu tono. Los nombres, teléfonos y correos nunca salen de tu navegador.",
    link: { label: "Qué pasa con tus datos", href: "#confianza" },
  },
  {
    id: "bandeja",
    title: "Tu equipo. Un solo WhatsApp.",
    body: "Tu número de siempre, con una bandeja para ti y hasta dos personas más, la ficha de cada cliente y tus ventas en etapas, de la consulta al cliente.",
    link: { label: "Ver la bandeja", href: "#precio" },
  },
  {
    id: "resultados",
    title: "Sabes cuánto te trajo. En plata.",
    body: "Le dices cuánto te deja una cita y allok cuenta lo que agendó el agente más tus ventas cerradas. A las 19:00 te llega el resumen del día.",
    link: { label: "Haz la cuenta", href: "/precio#cuenta" },
  },
];

export const HUB = {
  title: "Como sea que",
  titleEm: "vendas.",
  sub: "¿Tú solo con el celular? ¿Tú y dos personas más? ¿Anuncios que llegan a WhatsApp? allok se acomoda a cómo ya trabajas.",
  nodes: [
    { id: "whatsapp", label: "WhatsApp Business", note: "tu número de siempre" },
    { id: "calendar", label: "Google Calendar", note: "ve tus eventos" },
    { id: "meta", label: "Anuncios de Meta", note: "de qué anuncio llegó" },
    { id: "celular", label: "Tu celular", note: "avisos al momento" },
    { id: "equipo", label: "Tu equipo", note: "una sola bandeja" },
    { id: "web", label: "Tu web", note: "de ahí aprende" },
  ],
  ways: [
    {
      id: "agente",
      title: "El agente de allok",
      price: "US$99 al mes",
      body: "Listo hoy. Lo pruebas con tu web y lo enciendes cuando te guste cómo contesta.",
      cta: "Empieza gratis",
    },
    {
      id: "a-medida",
      title: "A medida",
      price: "Desde US$500",
      body: "¿Tu negocio necesita más? El agente, conectado a tu sistema, tus datos y tus procesos. Empieza con un diagnóstico gratis.",
      cta: "Habla con un agente",
    },
  ],
} as const;

export const PRICE = {
  title: "Un precio para tu",
  titleEm: "equipo.",
  sub: "Hasta 3 personas incluidas, sin seis meses adelantados y sin créditos de IA.",
  amount: 99,
  includes: [
    "El agente de IA, contestando todo el día",
    "Tu número de WhatsApp de siempre",
    "Una bandeja para hasta 3 personas, con la ficha de cada cliente",
    "Agenda, confirmaciones y tu Google Calendar",
    "Tus ventas en etapas y el resumen de las 19:00",
    "La configuración, gratis",
  ],
  custom: [
    "Tu sistema y tus datos, conectados",
    "Empieza con un diagnóstico gratis",
    "Sabes el precio antes de que empiece",
  ],
} as const;

export const TRUST_HEAD = {
  title: "Hecho para cuidar tu número. Y para no",
  titleEm: "estorbarte.",
} as const;

export const TRUST = [
  { title: "WhatsApp oficial", body: "Funciona con la API de WhatsApp Business de Meta. Nada de trucos que te pongan el número en riesgo." },
  { title: "Nace en pausa", body: "El agente no le escribe a nadie hasta que tú lo enciendes." },
  { title: "No inventa", body: "Lo que no sabe, no lo dice. Te pasa la conversación." },
  { title: "Ves por qué contestó", body: "Cada respuesta deja su razón, para que la corrijas si hace falta." },
  { title: "Tus llaves, cifradas", body: "Tus credenciales se guardan cifradas y nunca se muestran completas." },
] as const;

export const FAQ_HEAD = {
  title: "Lo que preguntan antes de",
  titleEm: "empezar.",
} as const;

export const SITE_FAQS = [
  { q: "¿Tengo que cambiar de número?", a: "No. Usas tu número de WhatsApp de siempre, conectado por la API oficial de Meta." },
  { q: "¿Y si el agente no sabe algo?", a: "No lo inventa. Le dice al cliente que lo confirma con tu equipo, te pasa la conversación y te avisa al celular." },
  { q: "¿Cuánto cuesta?", a: "US$99 al mes con hasta 3 personas de tu equipo, y la configuración gratis. Los primeros 7 días son gratis y sin tarjeta." },
  { q: "¿Hay contrato?", a: "No. Pagas mes a mes, cancelas cuando quieras y tienes 30 días de garantía." },
  { q: "¿Mi equipo también puede contestar?", a: "Sí. Hasta 3 personas, contándote a ti, entran a la misma bandeja, con la ficha de cada cliente, y el agente se hace a un lado cuando una persona toma la conversación." },
] as const;

export const FOOT = {
  word: "Te toca.",
  cta: "Empieza gratis, sin tarjeta",
  human: "Habla con un agente",
} as const;

/**
 * Los cuadros de producto: dibujados en código, nunca capturas del CRM, y
 * cada uno dice «Ejemplo». Los negocios son inventados y los textos de los
 * avisos copian el formato real del CRM (`lib/avisos.ts` en vocero-crm). No
 * llevan plata: lo que te trajo se cuenta con lo que tú le dices.
 */
export const FRAME_TAG = "Ejemplo";

export const FRAME_VOICE = {
  business: "Inmobiliaria Norte",
  note: "Rentas",
  voice: { length: "0:14", transcript: "Hola, busco un departamento de dos recámaras cerca del metro, para rentar desde enero." },
  reply: "¡Hola! Tengo dos opciones cerca del metro desde enero. ¿Te mando las fotos?",
  ask: "¿Aceptan perros grandes?",
  answer: "Eso lo confirmo con el equipo y te escribo hoy mismo.",
  handoff: "No lo sabía: te pasó la conversación",
} as const;

export const FRAME_TONE = {
  file: "Chat de WhatsApp con Ana.zip",
  reading: "Leyendo en tu navegador",
  learned: [
    { label: "Tus precios", value: "Clase suelta, mensualidad y curso de verano" },
    { label: "Tus respuestas", value: "Horarios, ubicación y qué traer a la primera clase" },
    { label: "Tu tono", value: "Tuteas, eres breve y cierras con «¿te aparto lugar?»" },
  ],
  privacy: "Nombres, teléfonos y correos no salen de tu navegador",
} as const;

export const FRAME_INBOX = {
  rows: [
    { name: "Mariana", text: "¿Y los sábados abren?", state: "agent", label: "Contesta el agente" },
    { name: "Carlos", text: "¿Me hacen factura?", state: "you", label: "Te necesita" },
    { name: "Lucía", text: "Perfecto, ahí nos vemos", state: "team", label: "La tomó Pedro" },
    { name: "Jorge", text: "Nota de voz", state: "agent", label: "Contesta el agente" },
  ],
  stages: ["Consulta", "Cita", "Cliente"],
} as const;

export const FRAME_RESULTS = {
  title: "Lo que te trajo tu agente",
  rows: [
    { op: "", label: "Citas que agendó el agente" },
    { op: "×", label: "Lo que te deja una cita, lo pones tú" },
    { op: "+", label: "Tus ventas cerradas" },
  ],
  total: "Lo que te trajo, en plata",
  note: "Sin ese número, allok no inventa plata.",
} as const;

/** Todo el texto del prototipo junto, para las pruebas de las reglas del texto. */
export function siteCopy(): string {
  return [
    HERO.title,
    HERO.titleEm,
    HERO.lead,
    HERO.cta,
    HERO.human,
    HERO.note,
    MOMENTS_HEAD.sub,
    ...MOMENTS_SITE.flatMap((m) => [m.word, m.title, m.body]),
    FACTURA.title,
    FACTURA.titleEm,
    FACTURA.sub,
    FEATURES_HEAD.title,
    FEATURES_HEAD.titleEm,
    FEATURES_HEAD.sub,
    ...FEATURES.flatMap((f) => [f.title, f.body, f.link.label]),
    HUB.title,
    HUB.titleEm,
    HUB.sub,
    ...HUB.nodes.flatMap((n) => [n.label, n.note]),
    ...HUB.ways.flatMap((w) => [w.title, w.price, w.body, w.cta]),
    PRICE.title,
    PRICE.titleEm,
    PRICE.sub,
    ...PRICE.includes,
    ...PRICE.custom,
    TRUST_HEAD.title,
    TRUST_HEAD.titleEm,
    ...TRUST.flatMap((t) => [t.title, t.body]),
    FAQ_HEAD.title,
    FAQ_HEAD.titleEm,
    ...SITE_FAQS.flatMap((f) => [f.q, f.a]),
    FOOT.word,
    FOOT.cta,
    FOOT.human,
    FRAME_TAG,
    ...Object.values(FRAME_VOICE).flatMap((v) => (typeof v === "string" ? [v] : Object.values(v))),
    FRAME_TONE.file,
    FRAME_TONE.reading,
    ...FRAME_TONE.learned.flatMap((l) => [l.label, l.value]),
    FRAME_TONE.privacy,
    ...FRAME_INBOX.rows.flatMap((r) => [r.name, r.text, r.label]),
    ...FRAME_INBOX.stages,
    FRAME_RESULTS.title,
    ...FRAME_RESULTS.rows.map((r) => r.label),
    FRAME_RESULTS.total,
    FRAME_RESULTS.note,
  ].join("\n");
}
