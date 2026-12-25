import { whatsappUrl } from "./contact";
import { CRM_APP_URL } from "./crm-app";

/**
 * Tres variantes de la portada del producto, cada una copia una táctica con la
 * que creció Zernio (US$1M al año en unos 10 meses, sin equipo de ventas):
 * anuncios y SEO sobre búsquedas exactas que ya quieren comprar, empezar gratis
 * sin tarjeta ni llamada, y precios publicados con calculadora. Adrián lo pidió
 * el 8 de diciembre de 2026: «prototipa distintas variantes copiando la
 * estrategia de growth de Zernio… creativo con el design y foco en ventas».
 *
 * Viven en /prototipos, sin indexar. Reglas de la casa: solo el precio que
 * Adrián decidió (US$99 al mes, configuración gratis, 7 días sin tarjeta,
 * garantía de 30 días), sin métricas ni testimonios inventados, y lo de Kommo
 * con su fuente y su fecha.
 */

export type VariantId = "alternativa-a-kommo" | "empieza-gratis" | "cuanto-cuesta";

export type Variant = {
  id: VariantId;
  n: number;
  name: string;
  /** La búsqueda o el anuncio que trae a esta página. */
  search: string;
  /** Qué táctica de Zernio copia, en una frase. */
  copies: string;
  /** El número que dice si funciona. */
  measure: string;
};

export const VARIANTS: readonly Variant[] = [
  {
    id: "alternativa-a-kommo",
    n: 1,
    name: "La factura",
    search: "«alternativa a Kommo», «Kommo precios», gente que ya paga Kommo",
    copies:
      "Su página de anuncios «Twilio alternative»: le habla a quien ya le paga a la competencia, pone las dos cuentas lado a lado, dice cuándo quedarse con el otro y propone cambiarse de a poco.",
    measure: "Cuentas creadas desde la página",
  },
  {
    id: "empieza-gratis",
    n: 2,
    name: "Empieza gratis",
    search: "«agente de IA para WhatsApp», «chatbot para WhatsApp»",
    copies:
      "Su regla de oro: empezar gratis, sin tarjeta y sin llamada de ventas, con algo que funciona en el primer minuto. Ellos te dan la llave de su API; aquí te llevas tu agente armado con tu web.",
    measure: "Agentes armados y cuántos pasan a cuenta",
  },
  {
    id: "cuanto-cuesta",
    n: 3,
    name: "La cuenta",
    search: "«cuánto cuesta un chatbot de WhatsApp», «precio WhatsApp API»",
    copies:
      "Sus páginas de precio y su calculadora: contestar la pregunta del precio mejor que nadie, con todo a la vista, y dejar que el número convenza.",
    measure: "Clics en «Empieza gratis» después de usar la cuenta",
  },
];

/** El registro del CRM, marcado con la variante para saber cuál vendió. */
export function registerFor(variant: VariantId): string {
  const url = new URL(`${CRM_APP_URL}/register`);
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "landing");
  url.searchParams.set("utm_campaign", variant);
  return url.toString();
}

/** La conversación por WhatsApp, con la variante en la primera frase. */
export function talkFor(variant: VariantId): string {
  const from: Record<VariantId, string> = {
    "alternativa-a-kommo": "Vengo de allok.fun, de la comparación con Kommo.",
    "empieza-gratis": "Vengo de allok.fun.",
    "cuanto-cuesta": "Vengo de allok.fun, de la página de precios.",
  };
  return whatsappUrl(`Hola, Adrián. ${from[variant]} `);
}

// ── allok ────────────────────────────────────────────────────────────────

/**
 * El precio del plan Completo, el que se nombra cuando se habla de «allok» a
 * secas (decidido el 4 de diciembre de 2026). Desde el 19 de diciembre hay una
 * escalera (US$49 / 99 / 199 / a medida, en `plans.ts`); la factura de Kommo
 * y la calculadora comparan contra Completo porque es el plan de 3 personas.
 */
export const ALLOK_PRICE = 99;

/** Lo que trae el plan de US$99, tal como lo cierra la app (plan Completo en `plans.ts`). */
export const INCLUDED = [
  "Tu número de WhatsApp de siempre",
  "Un agente que contesta con lo que sabe tu negocio",
  "Agenda citas y las confirma",
  "Una bandeja para hasta 3 personas, con la ficha de cada cliente",
  "Tus ventas en etapas, de la consulta al cliente",
  "La configuración: la hago yo, gratis",
] as const;

// ── Kommo ────────────────────────────────────────────────────────────────

/**
 * Lo que Kommo publica en español, consultado el 8 de diciembre de 2026.
 * Avanzado es su plan más barato con agente de IA (Básico ya no lo trae para
 * cuentas nuevas). Si Kommo cambia sus planes, cambian estos números y nada más.
 */
export const KOMMO = {
  plan: "Avanzado",
  perSeat: 30,
  months: 6,
  creditsPerSeat: 1250,
  creditsPerReply: 15,
  trialDays: 14,
  sources: [
    { label: "Precios de Kommo", href: "https://www.kommo.com/es/blog/kommo-precios/" },
    { label: "Créditos de IA de Kommo", href: "https://www.kommo.com/es/blog/kommo-ia-precios/" },
  ],
  reviews: { label: "Reseñas de Kommo en G2", href: "https://www.g2.com/products/kommo/reviews" },
} as const;

export const MIN_SEATS = 1;
/**
 * allok incluye hasta 3 personas, contando al dueño (el cupo de Completo en
 * el CRM). La factura compara el mismo equipo en las dos columnas, así que
 * no pasa de ahí: con más gente, la columna de allok ya no sería verdad.
 */
export const MAX_SEATS = 3;

export type Receipt = { seats: number; monthly: number; upfront: number; replies: number };

/** La cuenta de Kommo Avanzado para un equipo: lo que se paga antes de empezar y cuántas respuestas del agente trae. */
export function kommoReceipt(people: number): Receipt {
  const seats = Math.min(MAX_SEATS, Math.max(MIN_SEATS, Math.round(Number.isFinite(people) ? people : MIN_SEATS)));
  const monthly = seats * KOMMO.perSeat;
  return {
    seats,
    monthly,
    upfront: monthly * KOMMO.months,
    replies: Math.floor((seats * KOMMO.creditsPerSeat) / KOMMO.creditsPerReply),
  };
}

/** «US$1,080»: así se escriben los montos en estas páginas. */
export function usd(amount: number): string {
  return `US$${Math.round(amount).toLocaleString("en-US")}`;
}

/** Las quejas más repetidas de sus propios usuarios en G2, traducidas, con lo que hace allok. */
export const COMPLAINTS = [
  { said: "«Armarlo me tomó bastante tiempo.»", answer: "Te lo armo yo, gratis. Tú me cuentas tu negocio." },
  {
    said: "«Si queremos cambiar algo y no sabemos cómo, se vuelve frustrante.»",
    answer: "Me escribes por WhatsApp y lo ajustamos juntos.",
  },
  { said: "«Los créditos de IA son muy caros.»", answer: "Las respuestas del agente vienen incluidas en los US$99." },
] as const;

/** Cambiarse de a poco, como el «mueve un número primero» de Zernio. */
export const SWITCH = [
  { when: "Hoy", title: "Habla con tu agente", body: "Pega tu web aquí abajo y escríbele como si fueras un cliente. Sin cuenta." },
  {
    when: "Esta semana",
    title: "Pruébalo 7 días gratis",
    body: "Sin tarjeta. Le escribes como cliente antes de conectar nada, y Kommo sigue como está.",
  },
  {
    when: "Cuando te convenza",
    title: "Pasamos tu número",
    body: "Yo dejo todo andando con tu número de siempre. Y tienes 30 días de garantía.",
  },
] as const;

/** Cuándo Kommo te conviene más: decirlo vende más que esconderlo. */
export const STAY = [
  "Ya lo usas a diario y tu equipo lo domina. Cambiar a mitad de un periodo pagado rara vez compensa.",
  "Eres una sola persona y no necesitas agente de IA: Kommo Básico cuesta menos al mes.",
  "Son más de tres personas atendiendo el mismo WhatsApp: allok incluye hasta tres.",
  "Quieres armar tus automatizaciones tú mismo, con un editor visual.",
  "Necesitas un CRM para todo, más allá de WhatsApp.",
] as const;

// ── Empieza gratis ───────────────────────────────────────────────────────

/** Del minuto cero al primer pago: lo que cuesta cada tramo. */
export const TIMELINE = [
  { when: "Minuto 0", price: "Gratis", title: "Tu agente, armado con tu web", body: "Pegas tu web y le escribes como si fueras un cliente. Sin cuenta." },
  {
    when: "Días 1 a 7",
    price: "Gratis",
    title: "Con tu número y clientes reales",
    body: "Sin tarjeta. Nace en pausa y lo enciendes tú cuando te guste cómo contesta.",
  },
  {
    when: "Día 8",
    price: `US$${ALLOK_PRICE} al mes`,
    title: "Solo si te quedas",
    body: "Mes a mes, sin contrato. Cancelas cuando quieras y tienes 30 días de garantía.",
  },
] as const;

// ── La cuenta ────────────────────────────────────────────────────────────

export const MIN_VALUE = 1;
export const MAX_VALUE = 100_000;

/** Con cuántos clientes al mes se pagan los US$99, si cada cliente nuevo deja `value` dólares. */
export function paysOffWith(value: number): number {
  const v = Math.min(MAX_VALUE, Math.max(MIN_VALUE, Number.isFinite(value) ? value : MIN_VALUE));
  return Math.ceil(ALLOK_PRICE / v);
}

/** Lo que se paga, a quién y por qué. */
export const BILL = [
  { item: "allok", note: "El agente, la bandeja de tu equipo y la agenda. Esencial US$49, Completo US$99, Equipo US$199", price: "Desde US$49 al mes" },
  { item: "La configuración", note: "En Completo y Equipo la hago yo: cargo tu negocio y lo dejo contestando. En Esencial la haces tú", price: "US$0" },
  { item: "Tu equipo", note: "En la misma bandeja, contándote a ti: 1 persona en Esencial, hasta 3 en Completo y hasta 8 en Equipo", price: "US$0" },
  {
    item: "Las respuestas del agente",
    note: "Vienen en el plan: 1.000, 3.000 o 10.000 al mes. Te aviso antes de que se acaben, sin cobrarte de más",
    price: "US$0",
  },
  {
    item: "Meta, por WhatsApp",
    note: "Le cobra directo a tu negocio las plantillas y las respuestas que pasan de 1.000 al mes. allok no le suma nada.",
    price: "Según tus mensajes",
  },
] as const;

/** Lo que cuesta resolverlo de otra forma. */
export const OTHERS = [
  { how: `Kommo ${KOMMO.plan}, tres personas`, cost: `${usd(kommoReceipt(3).upfront)} antes de empezar: seis meses por adelantado.` },
  { how: "Alguien que conteste el WhatsApp", cost: "Un sueldo, y aun así nadie contesta a las once de la noche." },
  { how: "Hacerlo tú", cost: "Tus noches y tus domingos." },
] as const;

export const COST_FAQS = [
  { q: "¿Hay contrato o pago por adelantado?", a: "No. Pagas mes a mes y cancelas cuando quieras. Si prefieres pagar el año, son 10 meses y usas 12." },
  {
    q: "¿Cobran por usuario?",
    a: "No. El precio es del plan, no de cada persona: Esencial es para 1, Completo para hasta 3 y Equipo para hasta 8, contándote a ti.",
  },
  {
    q: "¿Cobran por mensaje o por respuesta?",
    a: "allok no. Cada plan trae sus respuestas del agente al mes: 1.000, 3.000 o 10.000. Meta sí: le cobra directo a tu negocio las plantillas y las respuestas que pasan de 1.000 al mes.",
  },
  {
    q: "¿Y si se me acaban las respuestas del mes?",
    a: "Te aviso antes de llegar. Si pasas el tope, el agente sigue un poco más y después espera al mes siguiente, o subes de plan. Lo que contestas tú a mano no se cuenta nunca.",
  },
  {
    q: "¿Qué pasa después de los 7 días gratis?",
    a: "Si entraste sin tarjeta, eliges tu plan, desde US$49 al mes; si no, el agente se pausa y no se te cobra nada. Si dejaste tu tarjeta al elegir el plan, ahí llega el primer cobro, y puedes cancelar antes.",
  },
  {
    q: "¿Y si necesito algo a medida?",
    a: "Los proyectos a medida van desde US$500. Empieza con un diagnóstico gratis y sabes el precio antes de que empiece.",
  },
] as const;
