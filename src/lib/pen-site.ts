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
export const SITE_LOGIN = `${CRM_APP_URL}/login`;
export const SITE_HUMAN = whatsappUrl("Hola, vengo de allok.fun. Quiero hablar con una persona sobre el agente para mi WhatsApp. ");

/** Lo que dice cada texto con el modo marketing encendido y apagado (como el interruptor de Sentry). */
export type Mk = { on: string; off: string };

/**
 * Un enlace del menú o del pie: «#seccion» vive en la portada, así que fuera
 * de ella se vuelve «/#seccion»; las rutas quedan como están.
 */
export function siteHref(href: string, home: boolean): string {
  return !home && href.startsWith("#") ? `/${href}` : href;
}

export const HERO = {
  title: { on: "Suéltalo. Está en buenas", off: "Un agente de IA para tu" } satisfies Mk,
  titleEm: { on: "manos.", off: "WhatsApp." } satisfies Mk,
  lead: {
    on: "Un agente de IA contesta tu WhatsApp, agenda y anota cada venta. Tú entras solo cuando de verdad hace falta.",
    off: "Contesta mensajes, agenda citas y ordena tus ventas. US$99 al mes, hasta 3 personas de tu equipo. Pruébalo 7 días gratis, sin tarjeta.",
  } satisfies Mk,
  reply: "Te toca.",
  hint: "Toca las manos",
  cta: "Empieza gratis, sin tarjeta",
  human: "Habla con un humano",
  mode: "Modo marketing",
  note: "Con la API oficial de WhatsApp Business",
} as const;

export const NAV = {
  price: "Precio",
  priceHref: "/precio",
  login: "Entrar",
  human: "Habla con un humano",
  start: "Empieza gratis",
  menu: "Menú",
  close: "Cerrar",
} as const;

export type MenuLink = { label: string; note?: string; href: string };
export type Menu = {
  id: string;
  label: string;
  groups: { title: string; links: MenuLink[] }[];
  /** La tarjeta de la derecha del menú: lo que más conviene abrir desde ahí. */
  feature: { title: string; body: string; href: string; cta: string };
};

/**
 * El mapa del sitio completo, como el menú de Sentry: Producto, Soluciones,
 * Recursos. Cada enlace lleva a una página que existe o a una sección de la
 * portada (las pruebas lo revisan).
 */
export const MENUS: Menu[] = [
  {
    id: "producto",
    label: "Producto",
    groups: [
      {
        title: "Lo que hace",
        links: [
          { label: "El agente de IA", note: "Contesta, oye notas de voz y no inventa", href: "#agente" },
          { label: "Aprende de tus chats", note: "Tus precios, tus respuestas, tu tono", href: "#tono" },
          { label: "La bandeja del equipo", note: "Hasta 3 en el mismo WhatsApp", href: "#bandeja" },
          { label: "Agenda", note: "Horarios libres y tu Google Calendar", href: "#momentos" },
          { label: "Resultados", note: "Lo que te trajo, en plata", href: "#resultados" },
        ],
      },
      {
        title: "Se conecta con",
        links: [
          { label: "WhatsApp Business", note: "La API oficial de Meta", href: "#conecta" },
          { label: "Google Calendar", note: "Ve tus eventos y no se cruza", href: "#conecta" },
          { label: "Anuncios de Meta", note: "De qué anuncio llegó cada chat", href: "#conecta" },
          { label: "Pruébalo con tu web", note: "Tu agente en unos 30 segundos", href: "#prueba" },
        ],
      },
    ],
    feature: {
      title: "Conoce a tu agente antes de pagar",
      body: "Pega la web de tu negocio y en unos 30 segundos le escribes como si fueras un cliente.",
      href: "#prueba",
      cta: "Pruébalo con tu web",
    },
  },
  {
    id: "soluciones",
    label: "Soluciones",
    groups: [
      {
        title: "Para lo que necesitas",
        links: [
          { label: "Vender por WhatsApp", href: "/agente-whatsapp" },
          { label: "Contestar de noche y en fin de semana", href: "#momentos" },
          { label: "Anuncios que llegan a WhatsApp", href: "#conecta" },
          { label: "Un equipo en un solo número", href: "#bandeja" },
          { label: "A medida para tu empresa", note: "Se conversa", href: "#a-medida" },
        ],
      },
      {
        title: "Por tipo de negocio",
        links: [
          { label: "Academias", href: "/whatsapp-para/academias" },
          { label: "Inmobiliarias", href: "/whatsapp-para/inmobiliarias" },
          { label: "Talleres", href: "/whatsapp-para/talleres" },
          { label: "Tiendas online", href: "/whatsapp-para/tiendas-online" },
          { label: "Clínicas", href: "/whatsapp-para/clinicas-esteticas" },
        ],
      },
    ],
    feature: {
      title: "¿Necesitas algo a tu medida?",
      body: "El agente, conectado a tu sistema y tus datos. Empieza con un diagnóstico gratis.",
      href: "#a-medida",
      cta: "Ver cómo funciona",
    },
  },
  {
    id: "recursos",
    label: "Recursos",
    groups: [
      {
        title: "Para decidir",
        links: [
          { label: "Precio y calculadora", href: "/precio" },
          { label: "allok frente a Kommo", href: "/alternativa-a/kommo" },
          { label: "allok frente a Leadsales", href: "/alternativa-a/leadsales" },
          { label: "allok frente a Wati", href: "/alternativa-a/wati" },
        ],
      },
      {
        title: "Para conocerlo",
        links: [
          { label: "Seguridad y control", note: "Tu número y tus datos", href: "#confianza" },
          { label: "Preguntas frecuentes", href: "#preguntas" },
          { label: "Para agentes de IA", note: "Qué es allok y cuánto cuesta, en texto", href: "/llms.txt" },
        ],
      },
    ],
    feature: {
      title: "¿Le pagas a Kommo?",
      body: "Pon cuántas personas son en tu equipo y mira las dos facturas, renglón por renglón.",
      href: "/alternativa-a/kommo",
      cta: "Comparar facturas",
    },
  },
];

export type Moment = { id: string; word: string; title: string; body: string };

export const MOMENTS_HEAD = {
  sub: { on: "Mientras atiendes a otro cliente, manejas o duermes.", off: "Lo que hace el agente en un día." } satisfies Mk,
} as const;

/** «Catch it. Fix it. Move on.», en allok: tres momentos de un día con el agente. */
export const MOMENTS_SITE: readonly Moment[] = [
  {
    id: "contesta",
    word: "Contesta.",
    title: "Contesta en segundos, también a las once de la noche",
    body: "Lee cada mensaje y contesta con lo que sabe tu negocio: precios, horarios, servicios.",
  },
  {
    id: "agenda",
    word: "Agenda.",
    title: "Agenda sin que muevas un dedo",
    body: "Ofrece solo horarios libres, anota la cita y la confirma. Mira tu Google Calendar para no cruzarse con lo tuyo.",
  },
  {
    id: "avisa",
    word: "Te avisa.",
    title: "Te escribe solo cuando te necesita",
    body: "Si una conversación pide a una persona, te llega al celular. A las 19:00, el resumen del día.",
  },
];

export const FACTURA = {
  label: "La parte donde comparamos facturas",
  title: { on: "¿CRM con IA? Más bien CRM con", off: "allok frente a" } satisfies Mk,
  titleEm: { on: "créditos.", off: "Kommo." } satisfies Mk,
  sub: "Kommo cobra por persona y por seis meses adelantados, y cada respuesta de su IA gasta créditos. allok cuesta US$99 al mes con hasta 3 personas de tu equipo y las respuestas del agente incluidas.",
} as const;

export const FEATURES_HEAD = {
  title: { on: "¿“Marca 1 para precios”? Eso no es un", off: "Lo que hace tu" } satisfies Mk,
  titleEm: { on: "agente.", off: "agente." } satisfies Mk,
  sub: "allok lee lo que te escriben, entiende qué piden y contesta como lo harías tú. Sin menús de opciones ni respuestas de robot.",
} as const;

export type Feature = { id: string; label: string; title: string; body: string; link: { label: string; href: string } };

/** El recorrido del producto: un cuadro dibujado y una frase por cosa que hace. */
export const FEATURES: readonly Feature[] = [
  {
    id: "agente",
    label: "El agente de IA",
    title: "No leíste los 40 mensajes. Tu agente sí.",
    body: "Contesta con tus precios, tus horarios y tus servicios. Oye las notas de voz y mira las fotos. Lo que no sabe no lo inventa: te pasa la conversación.",
    link: { label: "Conoce al agente", href: "/agente-whatsapp" },
  },
  {
    id: "tono",
    label: "Aprende de tus chats",
    title: "Habla como tú, porque leyó cómo hablas.",
    body: "Subes chats exportados de WhatsApp y aprende tus precios, tus respuestas y tu tono. Los nombres, teléfonos y correos nunca salen de tu navegador.",
    link: { label: "Así aprende", href: "#prueba" },
  },
  {
    id: "bandeja",
    label: "La bandeja",
    title: "Tu equipo. Un solo WhatsApp.",
    body: "Tu número de siempre, con una bandeja para ti y hasta dos personas más, la ficha de cada cliente y tus ventas en etapas, de la consulta al cliente.",
    link: { label: "Ver la bandeja", href: "#precio" },
  },
  {
    id: "resultados",
    label: "Resultados",
    title: "Sabes cuánto te trajo. En plata.",
    body: "Le dices cuánto te deja una cita y allok cuenta lo que agendó el agente más tus ventas cerradas. A las 19:00 te llega el resumen del día.",
    link: { label: "Haz la cuenta", href: "/precio#cuenta" },
  },
];

export const HUB = {
  title: { on: "Como sea que", off: "Con qué se" } satisfies Mk,
  titleEm: { on: "vendas.", off: "conecta." } satisfies Mk,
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
      body: "Listo hoy. Lo pruebas con tu web en 30 segundos y lo enciendes cuando te guste cómo contesta.",
      cta: "Empieza gratis",
    },
    {
      id: "a-medida",
      title: "A medida",
      price: "Se conversa",
      body: "¿Tu negocio necesita más? El agente, conectado a tu sistema, tus datos y tus procesos. Empieza con un diagnóstico gratis.",
      cta: "Habla con un humano",
    },
  ],
} as const;

export const SANDBOX = {
  label: "Pruébalo ahora",
  title: { on: "Empieza en 30", off: "Prueba el agente con tu" } satisfies Mk,
  titleEm: { on: "segundos.", off: "web." } satisfies Mk,
  sub: "Una línea, no cinco: la de tu web. Sin código, sin cuenta y sin tarjeta.",
  steps: [
    { title: "Pega tu web", body: "En unos 30 segundos le escribes a tu agente como si fueras un cliente." },
    { title: "Pruébalo 7 días gratis", body: "Sin tarjeta. Nace en pausa y lo enciendes tú cuando te guste cómo contesta." },
    { title: "Conecta tu número", body: "La configuración es gratis y la hace una persona contigo. Tu número de siempre." },
  ],
} as const;

export const PRICE = {
  title: { on: "Un precio para tu", off: "Cuánto" } satisfies Mk,
  titleEm: { on: "equipo.", off: "cuesta." } satisfies Mk,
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
  title: { on: "Hecho para cuidar tu número. Y para no", off: "Seguridad y" } satisfies Mk,
  titleEm: { on: "estorbarte.", off: "control." } satisfies Mk,
} as const;

export const TRUST = [
  { title: "WhatsApp oficial", body: "Funciona con la API de WhatsApp Business de Meta. Nada de trucos que te pongan el número en riesgo." },
  { title: "Nace en pausa", body: "El agente no le escribe a nadie hasta que tú lo enciendes." },
  { title: "No inventa", body: "Lo que no sabe, no lo dice. Te pasa la conversación." },
  { title: "Ves por qué contestó", body: "Cada respuesta deja su razón, para que la corrijas si hace falta." },
  { title: "Tus llaves, cifradas", body: "Tus credenciales se guardan cifradas y nunca se muestran completas." },
] as const;

export const FAQ_HEAD = {
  title: { on: "Lo que preguntan antes de", off: "Preguntas" } satisfies Mk,
  titleEm: { on: "empezar.", off: "frecuentes." } satisfies Mk,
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
  pitch: { on: "Llegaste al final. Tu premio: un último pitch.", off: "Empieza gratis o habla con una persona." } satisfies Mk,
  cta: "Empieza gratis, sin tarjeta",
  human: "Habla con un humano",
  agents: { lead: "¿Eres un agente de IA?", label: "Lee /llms.txt", href: "/llms.txt" },
  by: "allok · hecho por Adrián Ávila",
  columns: [
    {
      title: "Producto",
      links: [
        { label: "El agente de IA", href: "#agente" },
        { label: "La bandeja", href: "#bandeja" },
        { label: "Resultados", href: "#resultados" },
        { label: "Pruébalo con tu web", href: "#prueba" },
        { label: "Precio", href: "/precio" },
      ],
    },
    {
      title: "Comparar",
      links: [
        { label: "Kommo", href: "/alternativa-a/kommo" },
        { label: "Leadsales", href: "/alternativa-a/leadsales" },
        { label: "Wati", href: "/alternativa-a/wati" },
        { label: "La calculadora", href: "/precio#cuenta" },
      ],
    },
    {
      title: "Soluciones",
      links: [
        { label: "Vender por WhatsApp", href: "/agente-whatsapp" },
        { label: "Academias", href: "/whatsapp-para/academias" },
        { label: "Inmobiliarias", href: "/whatsapp-para/inmobiliarias" },
        { label: "A medida", href: "#a-medida" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacidad", href: "/es/privacidad" },
        { label: "Términos", href: "/es/terminos" },
        { label: "Eliminación de datos", href: "/eliminacion-de-datos" },
      ],
    },
  ],
} as const;

/**
 * Los cuadros de producto: dibujados en código, nunca capturas del CRM, y
 * cada uno dice «Ejemplo». Los negocios son inventados y los textos de los
 * avisos copian el formato real del CRM (`lib/avisos.ts` en vocero-crm). No
 * llevan plata: lo que te trajo se cuenta con lo que tú le dices.
 */
export const FRAME_TAG = "Ejemplo";

export type Bubble = { who: "them" | "agent"; text: string; time: string };

export const FRAME_NIGHT = {
  business: "Escuela Sol",
  note: "Clases de guitarra",
  messages: [
    { who: "them", text: "Hola! ¿Tienen clases de guitarra para niños? Mi hijo tiene 8", time: "23:47" },
    {
      who: "agent",
      text: "¡Hola! Sí, desde los 7 años: sábados a las 10:00 o a las 16:00. La primera clase es de prueba. ¿Le aparto un lugar?",
      time: "23:47",
    },
    { who: "them", text: "Sí, el sábado a las 10", time: "23:48" },
    { who: "agent", text: "Listo, quedó el sábado a las 10:00. ¿Cómo se llama tu hijo?", time: "23:48" },
  ],
} as const;

export const FRAME_AGENDA = {
  day: "Sábado",
  slots: [
    { time: "09:00", kind: "free", text: "Libre" },
    { time: "10:00", kind: "agent", text: "Clase de prueba: Mateo", note: "La agendó el agente" },
    { time: "11:00", kind: "calendar", text: "Ocupado", note: "Tu Google Calendar" },
    { time: "12:00", kind: "free", text: "Libre" },
    { time: "16:00", kind: "agent", text: "Clase de prueba: Sofía", note: "La agendó el agente" },
  ],
  push: { title: "Nueva cita: Mateo", body: "Agendada para sábado 10:00." },
} as const;

export const FRAME_PUSH = {
  time: "19:00",
  date: "jueves",
  items: [
    {
      when: "ahora",
      title: "Hoy te escribieron 9 clientes",
      body: "Tu agente contestó 23 mensajes y agendó 3 citas. 1 conversación te espera.",
    },
    {
      when: "hace 2 h",
      title: "Carlos necesita una respuesta tuya",
      body: "El agente no supo contestar: «¿Me hacen factura a nombre de mi empresa?»",
    },
  ],
} as const;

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
  const mk = (m: Mk) => `${m.on} ${m.off}`;
  return [
    mk(HERO.title),
    mk(HERO.titleEm),
    mk(HERO.lead),
    HERO.reply,
    HERO.hint,
    HERO.cta,
    HERO.human,
    HERO.mode,
    HERO.note,
    ...Object.values(NAV),
    ...MENUS.flatMap((m) => [
      ...m.groups.flatMap((g) => [g.title, ...g.links.flatMap((l) => [l.label, l.note ?? ""])]),
      m.feature.title,
      m.feature.body,
      m.feature.cta,
    ]),
    mk(MOMENTS_HEAD.sub),
    ...MOMENTS_SITE.flatMap((m) => [m.word, m.title, m.body]),
    FACTURA.label,
    mk(FACTURA.title),
    mk(FACTURA.titleEm),
    FACTURA.sub,
    mk(FEATURES_HEAD.title),
    mk(FEATURES_HEAD.titleEm),
    FEATURES_HEAD.sub,
    ...FEATURES.flatMap((f) => [f.label, f.title, f.body, f.link.label]),
    mk(HUB.title),
    mk(HUB.titleEm),
    HUB.sub,
    ...HUB.nodes.flatMap((n) => [n.label, n.note]),
    ...HUB.ways.flatMap((w) => [w.title, w.price, w.body, w.cta]),
    mk(SANDBOX.title),
    mk(SANDBOX.titleEm),
    SANDBOX.sub,
    ...SANDBOX.steps.flatMap((s) => [s.title, s.body]),
    mk(PRICE.title),
    mk(PRICE.titleEm),
    PRICE.sub,
    ...PRICE.includes,
    ...PRICE.custom,
    mk(TRUST_HEAD.title),
    mk(TRUST_HEAD.titleEm),
    ...TRUST.flatMap((t) => [t.title, t.body]),
    mk(FAQ_HEAD.title),
    mk(FAQ_HEAD.titleEm),
    ...SITE_FAQS.flatMap((f) => [f.q, f.a]),
    FOOT.word,
    mk(FOOT.pitch),
    FOOT.cta,
    FOOT.human,
    FOOT.agents.lead,
    FOOT.agents.label,
    ...FOOT.columns.flatMap((c) => [c.title, ...c.links.map((l) => l.label)]),
    FRAME_TAG,
    FRAME_NIGHT.business,
    FRAME_NIGHT.note,
    ...FRAME_NIGHT.messages.map((m) => m.text),
    ...FRAME_AGENDA.slots.flatMap((s) => [s.text, "note" in s ? s.note : ""]),
    FRAME_AGENDA.push.title,
    FRAME_AGENDA.push.body,
    ...FRAME_PUSH.items.flatMap((i) => [i.title, i.body]),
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
