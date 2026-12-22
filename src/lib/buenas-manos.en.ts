import { DESDE, obra } from "./agencia-web";
import * as es from "./buenas-manos";
import { pide } from "./buenas-manos-cliente";
import type { Idioma } from "./idioma";

/**
 * La portada en inglés: lo mismo que `buenas-manos.ts`, dicho como se dice en inglés. Lo que no es texto
 * (pantallas, colores, enlaces) sale del español, para que las dos versiones no se separen.
 */
const APPS_EN: Record<string, Pick<es.AppEnMano, "frase" | "hechos" | "estado" | "alt"> & { nombre?: string; enlace?: string; href?: string }> = {
  rei: {
    frase: "Run a whole building from your phone.",
    hechos: ["Fees, receipts and expenses in one place", "Reads the photo of a bill and proposes the entry", "Every neighbor sees their balance from a link, with nothing to install"],
    estado: "My own product, live",
    enlace: "Open reiprop.tech",
    alt: "Rei's resident portal with the month's balance and the building's notices, with sample data",
  },
  nodria: {
    frase: "The teacher talks. Nodria sorts it out.",
    hechos: ["One voice note splits itself by student", "Homework, permission slips and attendance, followed up", "A draft of the term report, always editable"],
    estado: "Private beta with teachers",
    alt: "Nodria's screen with the day's to-dos and the button to record a voice note, with sample data",
  },
  "allok-crm": {
    frase: "An AI agent answers your WhatsApp and books.",
    hechos: ["Answers with your business's facts and makes nothing up", "Books the appointment and notes it on the client's file", "Hands you the chat when it takes a person"],
    estado: "My own product, 7 days free",
    enlace: "See allok CRM",
    href: "/en/crm",
    alt: "allok CRM's home with a freshly booked appointment and the chats waiting for a person, with sample data",
  },
  ainetworking: {
    frase: "The platform of an AI community across Canada.",
    hechos: ["A site in English and French, with member access", "Learning paths and a national events calendar", "A blog and pages they publish without waiting for anyone"],
    estado: "In use",
    enlace: "Open ainetworking.org",
    alt: "AiNetworking Canada's home on a phone",
  },
  "ainetworking-seo": {
    nombre: "And its SEO",
    frase: "Every search lands on a page made for it.",
    hechos: ["An events page for each city, 11 in all", "184 pages in the sitemap, in two languages", "Every event checked with its organizer"],
    estado: "Live, as of December 22, 2026",
    enlace: "See the Toronto page",
    alt: "AiNetworking Canada's page of AI events in Toronto, on a phone",
  },
};

const APPS: readonly es.AppEnMano[] = es.APPS.map((a) => {
  const t = APPS_EN[a.id]!;
  const { href, ...texto } = t;
  return { ...a, ...texto, nombre: t.nombre ?? a.nombre, enlace: a.enlace && t.enlace ? { texto: t.enlace, href: href ?? a.enlace.href } : undefined };
});

const VIVE: Record<string, readonly [vive: string, deja: string]> = {
  kawsay: ["You meet the coffee's origin before its price.", "A specialty coffee that doesn't compete on being cheap."],
  vistacampo: ["A frightened family finds clear answers.", "The team publishes on its own, in several languages."],
  artistheway: ["You walk through the art as in a gallery.", "The piece sells in the same visit."],
  samer: ["You watch your building go up without calling anyone.", "“How is mine going?” gets answered on the page."],
  integra: ["You get what they do before the first meeting.", "The firm publishes without waiting for a developer."],
  "viaja-ven": ["You plan your route without opening twenty tabs.", "The whole itinerary travels by WhatsApp."],
  avepane: ["Fifty years of history, read on one page.", "Families, allies and volunteers know where to come in."],
};
const EXPERIENCIAS = es.EXPERIENCIAS.map((e) => ({ ...e, tipo: obra(e.id).tipo, vive: VIVE[e.id]![0], deja: VIVE[e.id]![1] }));

const SERVICIOS = [
  { id: "app", nombre: "An app for your operation", detalle: "I join as one more engineer on your team, connect the systems you already use and build the missing one.", precio: `From ${DESDE}`, href: pide("I want an app for my operation. Today we do it like this: ", "en") },
  { id: "experiencia", nombre: "An experience that sells", detalle: "A site or a store people understand, enjoy and leave with a message or a purchase.", precio: `From ${DESDE}`, href: pide("I want an experience that sells. My business is: ", "en") },
  { id: "agente", nombre: "An agent for your WhatsApp", detalle: "It answers, books and tells you when you are needed.", precio: "US$99 a month", href: "/agente-whatsapp" },
  { id: "ia", nombre: "Get found by AI and search engines", detalle: "So ChatGPT, Claude, Perplexity and Google know what you sell, where and for how much.", precio: "Ask for a quote", href: pide("I want AI and search engines to find me. My site is: ", "en") },
];

const META = {
  titulo: "Meta Tech Provider.",
  cuerpo: "Meta verified the company and reviewed the app that connects numbers to the official WhatsApp Business API. Your number doesn't depend on tricks.",
  nota: "Tech Provider is a type of access for developers. Meta does not work with allok or endorse it.",
};

const TRAZO = [
  { titulo: "You tell me", cuerpo: "One sentence is enough: “we keep losing appointments”." },
  { titulo: "I draw it", cuerpo: "You see the screen and the fixed price before any code exists." },
  { titulo: "AI takes the pen", cuerpo: "My agents write much of the code and run the tests." },
  { titulo: "And hands it back", cuerpo: "I review it by hand. Nothing reaches your customers without your ok." },
];

const HECHO_ASI = {
  texto: "This page was made that way. The hands are two photos with a skeleton in every finger, moved by a 3D engine written for this page, with no libraries.",
  enlace: { texto: "See the code", href: es.HECHO_ASI.enlace.href },
};

const PREGUNTA_POR_MI =
  "Read https://allok.fun/en/llms.txt and https://allok.fun/en. My business is: [write yours here]. Tell me honestly whether allok fits, what I should ask it for first and what I should ask before hiring it.";

const RECONOCER = [
  { titulo: "Be understood", cuerpo: "What you sell, where, at what hours and for how much, written for a person and for a machine." },
  { titulo: "Be confirmed", cuerpo: "The same facts on your site, on Google and on your profiles, plus reviews and mentions on sites that aren't yours." },
  { titulo: "Be measured", cuerpo: "We ask them the same questions before and after, and you see what they say about you." },
];

const RESPUESTAS_CRM: Record<string, readonly string[]> = {
  "What should I do today?": [
    "Start with two people and an appointment:",
    "Reply to Marco: he wants a Saturday slot and to pay in installments.",
    "Write to Laura before 7:40 pm, when her WhatsApp window closes.",
    "Sofía comes at 4 pm. She asked you to confirm the price.",
  ],
  "How's the week going?": [
    "41 people wrote this week:",
    "The agent answered 38 and booked 9 appointments.",
    "It handed you 6 chats. You have already closed 4.",
    "Tuesday night was the busiest moment.",
  ],
};

const CONFIANZA = [
  { titulo: "You talk to whoever builds it", cuerpo: "The same person designs, decides and delivers. There is no salesperson in between." },
  { titulo: "A fixed price before we start", cuerpo: "You know what you get, what it costs and when it arrives before you pay." },
  { titulo: "Your keys are encrypted", cuerpo: "Your WhatsApp credentials are stored encrypted and never shown in full." },
  { titulo: "The real status of every project", cuerpo: "What is in use says in use. What is beta says beta." },
];

const en = { APPS, EXPERIENCIAS, SERVICIOS, META, TRAZO, HECHO_ASI, PREGUNTA_POR_MI, RECONOCER, RESPUESTAS_CRM, CONFIANZA };
const espanol = {
  APPS: es.APPS,
  EXPERIENCIAS: es.EXPERIENCIAS,
  SERVICIOS: es.SERVICIOS,
  META: es.META,
  TRAZO: es.TRAZO,
  HECHO_ASI: es.HECHO_ASI,
  PREGUNTA_POR_MI: es.PREGUNTA_POR_MI,
  RECONOCER: es.RECONOCER,
  RESPUESTAS_CRM: es.RESPUESTAS_CRM,
  CONFIANZA: es.CONFIANZA,
};
export const textos = (idioma: Idioma) => (idioma === "en" ? en : espanol);
