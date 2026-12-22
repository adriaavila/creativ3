import { DESDE, obra } from "./agencia-web";
import { pide } from "./buenas-manos-cliente";
import { SEO_PAGES, seoPath } from "./seo-pages";

/**
 * La portada de allok.fun: «Suéltalo. Está en buenas manos.» (22 de diciembre de 2026).
 * Adrián pidió mostrar primero sus apps (Rei, Nodria, allok CRM, AI Networking con su SEO), después
 * las webs en imágenes, llegar fácil a los servicios y enseñar por qué confiar. El mismo día pidió que
 * las webs se cuenten como experiencias con resultado, que «Con IA, sin levantar el lápiz» sea lo
 * principal, y que el posicionamiento hable de las IA además de los buscadores.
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

export const ESPALDA = `${V3D}/espalda-allok.webp`;

/**
 * Las webs, contadas como experiencias: qué vive quien llega y qué se lleva el negocio. Sale de lo que
 * cada sitio hace (`projects.ts`), sin métricas: si no se midió, no se dice cuánto.
 */
const VIVE: readonly [id: string, vive: string, deja: string][] = [
  ["kawsay", "Conoces el origen del café antes que el precio.", "Un café de especialidad que no compite por barato."],
  ["vistacampo", "Una familia con miedo encuentra respuestas claras.", "El equipo publica solo y en varios idiomas."],
  ["artistheway", "Recorres el arte como en una galería.", "La obra se compra en la misma visita."],
  ["samer", "Ves subir tu edificio sin llamar a nadie.", "«¿Cómo va lo mío?» se contesta en la página."],
  ["integra", "Entiendes qué hacen antes de la primera reunión.", "La consultora publica sin esperar a un programador."],
  ["viaja-ven", "Armas tu ruta sin abrir veinte pestañas.", "El itinerario se comparte entero por WhatsApp."],
  ["avepane", "Cincuenta años de historia se leen en una página.", "Familias, aliados y voluntarios saben por dónde entrar."],
];
export const EXPERIENCIAS = VIVE.map(([id, vive, deja]) => {
  const o = obra(id);
  return { id, nombre: o.name, tipo: o.tipoEs, vive, deja, src: `/projects/${id}/01-desktop.jpg`, href: o.liveUrl ?? `/work/${id}` };
});


export const SERVICIOS = [
  { id: "app", nombre: "Una app para tu operación", detalle: "Entro como un ingeniero más de tu equipo, conecto los sistemas que ya usas y construyo el que falta.", precio: `Desde ${DESDE}`, href: pide("Quiero una app para mi operación. Hoy lo hacemos así: ") },
  { id: "experiencia", nombre: "Una experiencia que venda", detalle: "Un sitio o una tienda que se entiende, se disfruta y termina en un mensaje o una compra.", precio: `Desde ${DESDE}`, href: pide("Quiero una experiencia que venda. Mi negocio es: ") },
  { id: "agente", nombre: "Un agente para tu WhatsApp", detalle: "Contesta, agenda y te avisa cuando haces falta tú.", precio: "US$99 al mes", href: "/agente-whatsapp" },
  { id: "ia", nombre: "Que te encuentren las IA y los buscadores", detalle: "Que ChatGPT, Claude, Perplexity y Google sepan qué vendes, dónde y por cuánto.", precio: "Te lo cotizo", href: pide("Quiero que me encuentren las IA y los buscadores. Mi web es: ") },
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

/** El trazo del lápiz, de una mano a la otra: cómo se hace un proyecto, de tu frase a lo que queda en uso. */
export const TRAZO = [
  { titulo: "Me cuentas", cuerpo: "Una frase tuya alcanza: «se me pierden las citas»." },
  { titulo: "Lo dibujo", cuerpo: "Ves la pantalla y el precio cerrado antes de que exista el código." },
  { titulo: "La IA toma el lápiz", cuerpo: "Mis agentes escriben buena parte del código y corren las pruebas." },
  { titulo: "Y me lo devuelve", cuerpo: "Lo reviso a mano. Nada llega a tus clientes sin tu ok." },
] as const;

export const HECHO_ASI = {
  texto:
    "Esta página se hizo así. Las manos son dos fotos con un esqueleto en cada dedo, movidas por un motor 3D escrito para esta página, sin librerías.",
  enlace: { texto: "Ver el código", href: "https://github.com/adriaavila/creativ3" },
} as const;

/** Para quien duda de mí: la misma idea, sobre allok. */
export const PREGUNTA_POR_MI =
  "Lee https://allok.fun/llms.txt y https://allok.fun. Mi negocio es: [escribe aquí el tuyo]. Dime con honestidad si allok me sirve, qué le pediría primero y qué le preguntaría antes de contratar.";

/** Lo que de verdad pesa para que una IA te nombre, en orden de trabajo. Sin prometer posiciones. */
export const RECONOCER = [
  { titulo: "Que te entiendan", cuerpo: "Qué vendes, dónde, a qué hora y por cuánto, escrito para una persona y para una máquina." },
  { titulo: "Que te confirmen", cuerpo: "Los mismos datos en tu web, en Google y en tus redes, y reseñas y menciones en sitios que no son tuyos." },
  { titulo: "Que se mida", cuerpo: "Les hacemos las mismas preguntas antes y después, y ves qué contestan de ti." },
] as const;

/** «Pregúntale a tu CRM»: las tres preguntas sugeridas del CRM, con respuestas de ejemplo. La primera frase del resto sale de `pregunta-crm.ts`. */
export const RESPUESTAS_CRM: Record<string, readonly string[]> = {
  "¿Qué hago hoy?": [
    "Empieza por dos personas y una cita:",
    "Contéstale a Marco: quiere turno el sábado y pagar en cuotas.",
    "Escríbele a Laura antes de las 19:40, cuando se cierra su ventana de WhatsApp.",
    "A las 16:00 llega Sofía. Pidió que le confirmes el precio.",
  ],
  "¿Cómo va la semana?": [
    "Esta semana escribieron 41 personas:",
    "El agente contestó a 38 y agendó 9 citas.",
    "Te pasó 6 conversaciones. Ya cerraste 4.",
    "El martes a la noche fue el momento con más mensajes.",
  ],
};

/** La cabecera: primero las historias, después cómo se trabaja y lo que ya está listo para usar. */
export const MENU = [
  { nombre: "Historias", href: "/casos" },
  { nombre: "Cómo trabajo", href: "/a-medida" },
  { nombre: "Productos", href: "/productos" },
] as const;

export const CONFIANZA = [
  { titulo: "Hablas con quien lo construye", cuerpo: "La misma persona diseña, decide y entrega. No hay un vendedor en el medio." },
  { titulo: "Precio cerrado antes de empezar", cuerpo: "Sabes qué recibes, cuánto cuesta y cuándo llega antes de pagar." },
  { titulo: "Tus claves van cifradas", cuerpo: "Las credenciales de tu WhatsApp se guardan cifradas y nunca se muestran completas." },
  { titulo: "El estado real de cada proyecto", cuerpo: "Lo que está en uso dice en uso. Lo que es beta dice beta." },
] as const;

/** El pie: qué contratar, para quién y contra qué se compara. Todas las rutas existen. */
export const PIE: readonly { titulo: string; enlaces: readonly (readonly [string, string])[] }[] = [
  { titulo: "Contratar", enlaces: [["Cómo trabajo", "/a-medida"], ["Agente para WhatsApp", "/agente-whatsapp"], ["Precios", "/precio"], ["Productos", "/productos"]] },
  { titulo: "WhatsApp para", enlaces: SEO_PAGES.filter((p) => p.kind === "vertical").map((p) => [p.h1.replace("WhatsApp para ", "").replace(/^./, (c) => c.toUpperCase()), seoPath(p)] as const) },
  { titulo: "Alternativa a", enlaces: SEO_PAGES.filter((p) => p.kind === "comparison").map((p) => [p.h1.replace("Alternativa a ", "").replace(" para WhatsApp", ""), seoPath(p)] as const) },
  { titulo: "Conocer", enlaces: [["Historias", "/casos"], ["Todo el trabajo", "/historia"], ["Lab", "/lab"], ["Cuaderno", "/adrian"], ["Para agentes de IA", "/llms.txt"]] },
];
