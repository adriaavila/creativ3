import { whatsappUrl } from "./contact";
import { DESDE, obra } from "./agencia-web";

/**
 * La portada de allok.fun: «Tu negocio, en buenas manos» (22 de diciembre de 2026).
 * Adrián pidió mostrar primero sus apps (Rei, Nodria, allok CRM, AI Networking con su SEO), después
 * las webs en imágenes, llegar fácil a los servicios y enseñar por qué confiar.
 *
 * Reglas: cada frase sale de lo que el producto hace hoy. Nada de métricas de clientes sin su
 * permiso, nada de logos de Meta ni la palabra «Partner».
 */
const V3D = "/hero/3d";

export type AppEnMano = {
  id: string;
  nombre: string;
  frase: string;
  hechos: readonly string[];
  estado: string;
  enlace?: { texto: string; href: string };
  pantalla: string;
  alt: string;
  /** La luz que esa pantalla echa sobre las manos. */
  color: [number, number, number];
};

export const APPS: readonly AppEnMano[] = [
  {
    id: "rei",
    nombre: "Rei",
    frase: "Administra un edificio completo desde el celular.",
    hechos: ["Cuotas, comprobantes y gastos en un solo lugar", "Lee la foto de una factura y propone el asiento", "Cada vecino ve su saldo desde un enlace, sin instalar nada"],
    estado: "Producto propio, en línea",
    enlace: { texto: "Abrir reiprop.tech", href: "https://reiprop.tech" },
    pantalla: `${V3D}/pantalla-rei.webp`,
    alt: "Portal del residente de Rei con el saldo del mes y los avisos del edificio, con datos de ejemplo",
    color: [0.62, 1, 0.68],
  },
  {
    id: "nodria",
    nombre: "Nodria",
    frase: "El profesor habla. Nodria ordena.",
    hechos: ["Una nota de voz se separa sola por alumno", "Deberes, autorizaciones y asistencia con su seguimiento", "Borrador del informe del trimestre, siempre editable"],
    estado: "Beta privada con docentes",
    pantalla: `${V3D}/pantalla-nodria.webp`,
    alt: "Pantalla de Nodria con los pendientes del día y el botón para grabar una nota de voz, con datos de ejemplo",
    color: [0.86, 0.36, 1],
  },
  {
    id: "allok-crm",
    nombre: "allok CRM",
    frase: "Un agente de IA contesta tu WhatsApp y agenda.",
    hechos: ["Responde con los datos de tu negocio y no inventa", "Agenda la cita y la anota en la ficha del cliente", "Te pasa la conversación cuando hace falta una persona"],
    estado: "Producto propio, 7 días gratis",
    enlace: { texto: "Probar con mi negocio", href: "/agente-whatsapp#tu-demo" },
    pantalla: `${V3D}/pantalla-allok.webp`,
    alt: "Inicio de allok CRM con una cita recién agendada y las conversaciones que esperan a una persona, con datos de ejemplo",
    color: [0.5, 0.64, 1],
  },
  {
    id: "ainetworking",
    nombre: "AI Networking",
    frase: "La plataforma de una comunidad de IA en todo Canadá.",
    hechos: ["Sitio en inglés y francés, con acceso para miembros", "Rutas de aprendizaje y calendario nacional de eventos", "Blog y páginas que se publican sin esperar a nadie"],
    estado: "En uso",
    enlace: { texto: "Abrir ainetworking.org", href: "https://www.ainetworking.org" },
    pantalla: `${V3D}/pantalla-ain.webp`,
    alt: "Portada en celular de AiNetworking Canada",
    color: [1, 0.93, 0.8],
  },
  {
    id: "ainetworking-seo",
    nombre: "Y su SEO",
    frase: "Cada búsqueda llega a una página hecha para ella.",
    hechos: ["Una página de eventos por cada ciudad, 11 en total", "184 páginas en el mapa del sitio, en dos idiomas", "Cada evento, revisado con su organizador"],
    estado: "En línea, al 22 de diciembre de 2026",
    enlace: { texto: "Ver la página de Toronto", href: "https://www.ainetworking.org/ai-events/toronto" },
    pantalla: `${V3D}/pantalla-seo.webp`,
    alt: "Página de eventos de IA en Toronto de AiNetworking Canada en un celular",
    color: [0.7, 0.8, 1],
  },
];

export const ESPALDA = `${V3D}/pantalla-espalda.webp`;

export const WEBS = ["kawsay", "vistacampo", "samer", "artistheway", "integra", "viaja-ven", "avepane"].map((id) => {
  const o = obra(id);
  return { id, nombre: o.name, tipo: o.tipoEs, linea: o.lineaEs, src: `/projects/${id}/01-desktop.jpg`, href: o.liveUrl ?? `/work/${id}` };
});

const pide = (que: string) => whatsappUrl(`Hola, Adrián. Vengo de allok.fun. ${que}`);

export const SERVICIOS = [
  { id: "app", nombre: "Una app para tu equipo", detalle: "Lo que hoy vive en un cuaderno o en un Excel, en el celular de todos.", precio: `Desde ${DESDE}`, href: pide("Quiero una app para mi equipo. Hoy lo hacemos así: ") },
  { id: "web", nombre: "Una web que venda", detalle: "Que quien llega entienda, confíe y te escriba.", precio: `Desde ${DESDE}`, href: pide("Quiero una web que venda. Mi negocio es: ") },
  { id: "agente", nombre: "Un agente para tu WhatsApp", detalle: "Contesta, agenda y te avisa cuando haces falta tú.", precio: "US$99 al mes", href: "/agente-whatsapp" },
  { id: "seo", nombre: "Que te encuentren en Google", detalle: "Páginas para lo que tu cliente ya está buscando.", precio: "Te lo cotizo", href: pide("Quiero que me encuentren en Google. Mi web es: ") },
] as const;

/**
 * Meta no publica un sello para Tech Providers: el único oficial es el de Meta Business Partner y se
 * reclama en Partnership Home al subir a Tech Partner. Hasta entonces va en texto, sin logos.
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/upgrade-to-tech-partner
 */
export const META = {
  titulo: "Tech Provider de Meta.",
  cuerpo:
    "Meta verificó la empresa y revisó la aplicación que conecta números a la API oficial de WhatsApp Business. Tu número no depende de trucos.",
  nota: "Tech Provider es un tipo de acceso para desarrolladores. No es una sociedad con Meta ni un aval de Meta.",
} as const;

/** El trazo del lápiz: cómo se hace un proyecto con agentes de IA, de tu frase a lo que queda en uso. */
export const TRAZO = [
  { titulo: "Me cuentas", cuerpo: "Una frase tuya alcanza: «se me pierden las citas»." },
  { titulo: "Lo dibujo", cuerpo: "Ves la pantalla y el precio cerrado antes de que exista el código." },
  { titulo: "Mis agentes lo construyen", cuerpo: "Escriben buena parte del código y corren las pruebas." },
  { titulo: "Lo reviso a mano", cuerpo: "Nada sale sin mi ok, y nada llega a tus clientes sin el tuyo." },
] as const;

export const HECHO_ASI = {
  texto:
    "Esta página se hizo así. Las manos son dos fotos con un esqueleto en cada dedo, movidas por un motor 3D escrito para esta página, sin librerías.",
  enlace: { texto: "Ver el código", href: "https://github.com/adriaavila/creativ3" },
} as const;

const PREGUNTA_IA =
  "Lee https://allok.fun/llms.txt y https://allok.fun. Mi negocio es: [escribe aquí el tuyo]. Dime con honestidad si Adrián, de allok, me sirve, qué le pediría primero y qué le preguntaría antes de contratarlo.";
export const IAS = [
  { nombre: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PREGUNTA_IA)}` },
  { nombre: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PREGUNTA_IA)}` },
  { nombre: "Perplexity", href: `https://www.perplexity.ai/search?q=${encodeURIComponent(PREGUNTA_IA)}` },
] as const;

export const CONFIANZA = [
  { titulo: "Hablas conmigo", cuerpo: "Soy Adrián. Diseño, decido y entrego. No hay un vendedor en el medio." },
  { titulo: "Precio cerrado antes de empezar", cuerpo: "Sabes qué recibes, cuánto cuesta y cuándo llega antes de pagar." },
  { titulo: "Tus claves van cifradas", cuerpo: "Las credenciales de tu WhatsApp se guardan cifradas y nunca se muestran completas." },
  { titulo: "El estado real de cada proyecto", cuerpo: "Lo que está en uso dice en uso. Lo que es beta dice beta." },
] as const;

export const WA_FINAL = pide("Quiero dejar mi negocio en buenas manos. Te cuento: ");

/** El pie: pocas salidas, y todas a páginas que existen. */
export const PIE = [
  { titulo: "Contratar", enlaces: [["Apps y webs a medida", "/a-medida"], ["Agente para WhatsApp", "/agente-whatsapp"], ["Precios", "/precio"]] },
  { titulo: "Mirar", enlaces: [["Todo el trabajo", "/historia"], ["Casos", "/casos"], ["Lab", "/lab"]] },
  { titulo: "Adrián", enlaces: [["Cuaderno", "/adrian"], ["GitHub", "https://github.com/adriaavila"], ["hi@allok.fun", "mailto:hi@allok.fun"]] },
] as const;
