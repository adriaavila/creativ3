import { whatsappUrl } from "./contact";
import { PIEZAS, type Pieza } from "./vitrina";

/**
 * La web de agencia de allok.fun. Empezó como prototipos (19 de diciembre de 2026). Adrián pidió una
 * web enfocada en la agencia, con sus proyectos contados como historia, y los
 * productos (el agente de WhatsApp) en páginas propias como ofertas sueltas.
 * «Proyectos a medida desde US$500» es su frase.
 *
 * Las reglas de `vitrina.ts` valen aquí: cada frase sale de lo que la pieza
 * hace de verdad (traducido de `vitrina.ts`), sin métricas ni testimonios.
 * Cuadra no sale: no está en uso. Vocero es de Kevin: tampoco.
 */

/** Las rutas vivas de la web de agencia (20 de diciembre de 2026). */
export const RUTAS = {
  inicio: "/",
  agente: "/agente-whatsapp",
  aMedida: "/a-medida",
  productos: "/productos",
} as const;

export const WA_MEDIDA = whatsappUrl("Hola, vengo de allok.fun. Quiero un proyecto a medida. Lo que necesito es: ");
export const WA_HOLA = whatsappUrl("Hola, vengo de allok.fun. Lo que más tiempo nos quita en el negocio es: ");

export const DESDE = "US$500";

/** Tipo y frase en español de cada pieza que cuentan los prototipos. */
const ES: Record<string, { tipo: string; linea: string }> = {
  samer: { tipo: "Constructora", linea: "Quien compra compara lote, precio y entrega antes de pedir la visita." },
  "taller-samer": { tipo: "Taller mecánico", linea: "Órdenes, repuestos y horas por máquina, sin papel." },
  vistacampo: { tipo: "Sitio institucional", linea: "Un tema delicado, contado con confianza." },
  "almacen-vc": { tipo: "Inventario", linea: "El stock crítico se ve antes de que se acabe." },
  mistica: { tipo: "Escuela de natación", linea: "Alumnos, asistencia y pagos contando la misma historia." },
  soapy: { tipo: "Lavandería", linea: "Cada orden, seguida de la entrega al retiro." },
  "rei-fm": { tipo: "Administración de edificios", linea: "Tu edificio, administrado. El cierre del mes sin hojas de cálculo." },
  "ainetworking-canada": { tipo: "Comunidad de IA", linea: "De no saber por dónde empezar a un plan de seis meses." },
  integra: { tipo: "Consultora", linea: "Se explica sola antes de la primera reunión." },
  kawsay: { tipo: "Café de especialidad", linea: "Vende el origen, no solo el grano." },
  avepane: { tipo: "Organización social", linea: "Cincuenta años de trabajo social en una página." },
  "viaja-ven": { tipo: "Turismo gastronómico", linea: "Inspirarse y decidir en la misma pantalla." },
  artistheway: { tipo: "Tienda de arte", linea: "Arte digital presentado como pieza de colección." },
  "frontai-landing": { tipo: "Agente de voz", linea: "Contesta el teléfono y lleva la llamada al siguiente paso." },
};

export const ESTADO_ES: Record<Pieza["status"], string> = {
  launched: "En uso",
  improving: "Creciendo",
  demo: "Demo",
  prototype: "Prototipo",
};

export type Obra = Pieza & { tipoEs: string; lineaEs: string };

export function obra(id: string): Obra {
  const p = PIEZAS.find((x) => x.id === id);
  const es = ES[id];
  if (!p || !es) throw new Error(`Pieza sin datos para el prototipo: ${id}`);
  return { ...p, tipoEs: es.tipo, lineaEs: es.linea };
}

/** Todas las piezas que tienen texto en español, en uso primero. */
export const OBRAS: Obra[] = Object.keys(ES)
  .filter((id) => PIEZAS.some((p) => p.id === id))
  .map(obra)
  .sort((a, b) => Number(b.status === "launched") - Number(a.status === "launched"));

export const CUENTA = {
  piezas: OBRAS.length,
  enUso: OBRAS.filter((o) => o.status === "launched").length,
};

/** Las tres puertas de la agencia. */
export const PUERTAS = [
  {
    id: "webs",
    n: "01",
    nombre: "Webs que venden",
    cuerpo: "Sitios, tiendas y landings que explican tu negocio antes de la primera llamada y llevan a quien llega a escribir, comprar o agendar.",
    obras: ["samer", "vistacampo", "kawsay"],
  },
  {
    id: "sistemas",
    n: "02",
    nombre: "Sistemas que reemplazan el papel",
    cuerpo: "Apps para el día a día del equipo: órdenes, inventario, asistencia, pagos. Lo que hoy vive en un cuaderno, un Excel o la memoria de alguien.",
    obras: ["mistica", "soapy", "almacen-vc"],
  },
  {
    id: "agentes",
    n: "03",
    nombre: "Agentes de IA",
    cuerpo: "Agentes que contestan, leen facturas, agendan y anotan. Siempre con una persona que aprueba lo que importa.",
    obras: ["rei-fm", "frontai-landing"],
  },
] as const;

/** La historia en capítulos: de dónde viene Adrián y qué fue construyendo. Datos de `SobreMi.tsx`. */
export const CAPITULOS = [
  {
    n: "01",
    titulo: "Medir",
    cuerpo:
      "Soy ingeniero industrial. Empecé midiendo la producción de una fábrica de cerámica en Tarija: cuánto sale, dónde se para, qué se repite.",
    obras: [] as string[],
  },
  {
    n: "02",
    titulo: "Ver el negocio como un sistema",
    cuerpo:
      "Tres años en SAMER, la constructora, haciendo visibles con datos las compras, los costos y el avance de cada obra. Ahí aprendí dónde se atasca un negocio y dónde se va la plata. Después les hice la web y el sistema del taller.",
    obras: ["samer", "taller-samer"],
  },
  {
    n: "03",
    titulo: "Webs que se explican solas",
    cuerpo:
      "Para una clínica, una consultora, un café y una organización social: que quien llega entienda, confíe y escriba, sin esperar a una reunión.",
    obras: ["vistacampo", "integra", "kawsay", "avepane"],
  },
  {
    n: "04",
    titulo: "Sistemas que sacan el papel",
    cuerpo:
      "Una escuela de natación, una lavandería, un almacén. El trabajo que se hacía a mano o de memoria, ahora en el celular del equipo y con su historial.",
    obras: ["mistica", "soapy", "almacen-vc", "ainetworking-canada"],
  },
  {
    n: "05",
    titulo: "Agentes y productos propios",
    cuerpo:
      "Con lo aprendido armé productos míos: Rei administra edificios y lee cada factura; allok pone un agente de IA a contestar el WhatsApp de un negocio.",
    obras: ["rei-fm"],
  },
] as const;

export const COMO = [
  { n: "1", titulo: "Hablamos", cuerpo: "Me cuentas qué te quita tiempo. Si no es para software, te lo digo." },
  { n: "2", titulo: "Precio cerrado", cuerpo: "Antes de escribir una línea sabes qué entrego, cuándo y cuánto cuesta." },
  { n: "3", titulo: "Lo construyo", cuerpo: "Trabajo con agentes de IA que escriben buena parte del código. Tú hablas conmigo de principio a fin." },
  { n: "4", titulo: "Queda en uso", cuerpo: "Nada sale sin mi ok, y nada llega a tus clientes sin el tuyo." },
] as const;

/** Las ofertas sueltas: cada una en su página. Precios de la escalera aprobada el 19 de diciembre. */
export const OFERTAS = [
  {
    id: "agente",
    href: RUTAS.agente,
    etiqueta: "Producto",
    nombre: "Agente de IA para WhatsApp",
    linea: "Contesta tu WhatsApp, agenda y anota cada venta. Tú entras cuando hace falta.",
    precio: "producto aparte, con sus planes en /crm",
  },
  {
    id: "a-medida",
    href: RUTAS.aMedida,
    etiqueta: "Servicio",
    nombre: "Proyectos a medida",
    linea: "Una web, un sistema o un agente hecho para tu negocio, con precio cerrado antes de empezar.",
    precio: `desde ${DESDE}`,
  },
] as const;

export const PLANES = [
  { nombre: "Esencial", precio: 49, nota: "Para empezar solo", items: ["Contesta fuera de tu horario", "1 persona", "1.000 respuestas de IA al mes"] },
  {
    nombre: "Completo",
    precio: 99,
    nota: "Con todo instalado",
    destacado: true,
    items: ["Contesta todo el día", "Hasta 3 personas", "3.000 respuestas de IA al mes", "Lo dejo instalado gratis", "Garantía de 30 días"],
  },
  { nombre: "Equipo", precio: 199, nota: "Para equipos", items: ["Hasta 8 personas", "10.000 respuestas de IA al mes", "Revisión mensual conmigo"] },
] as const;


/** La parte AI-native: cómo opera una empresa de una persona. Solo lo que existe en los repos. */
export const EMPRESA = [
  {
    n: "01",
    titulo: "Los agentes escriben el código",
    cuerpo: "Diseño, decido y reviso cada pantalla. Agentes de IA escriben buena parte del código, por eso una persona entrega lo que antes pedía un equipo.",
  },
  {
    n: "02",
    titulo: "Un agente atiende el WhatsApp de un negocio",
    cuerpo: "El agente que vendo responde, agenda y le pasa la conversación al dueño cuando hace falta una persona.",
  },
  {
    n: "03",
    titulo: "Una demo se arma sola",
    cuerpo: "Pegas la web de tu negocio y le escribes a un agente que ya la leyó. Sin llamada de ventas.",
  },
  {
    n: "04",
    titulo: "Todo se ve",
    cuerpo: "Cada proyecto dice su estado real: en uso, creciendo, demo o prototipo. Lo que no está en uso no se vende como si lo estuviera.",
  },
] as const;

export const PREGUNTAS = [
  {
    q: "¿Cuánto cuesta un proyecto a medida?",
    a: "El diagnóstico es gratis. El primer sprint cuesta desde US$500, con un precio cerrado de lo que entrego y cuándo. Después, una mensualidad para que los agentes sigan funcionando y mejorando.",
  },
  {
    q: "¿Qué es un forward deployed engineer?",
    a: "Un ingeniero que trabaja dentro de tu operación en vez de esperar una lista de requisitos. Mira cómo se hace el trabajo, construye ahí mismo y se queda hasta que tu equipo lo usa. Así trabajo en los proyectos a medida.",
  },
  {
    q: "¿Qué tipo de proyectos haces?",
    a: "Experiencias web que venden (sitios, tiendas y landings), apps para el día a día del equipo (pagos, inventario, órdenes, asistencia) y agentes de IA que contestan, agendan o leen documentos.",
  },
  {
    q: "¿Puedes garantizar que ChatGPT o Google me recomienden?",
    a: "No, y nadie puede prometer eso. Lo que hago es que tu información esté clara, sea la misma en todos lados y aparezca en sitios que las IA y los buscadores leen. Después les hacemos las mismas preguntas y ves qué cambió.",
  },
  {
    q: "¿Con quién hablo durante el proyecto?",
    a: "Con quien lo diseña y lo construye, de la primera conversación a la entrega. No pasas por un vendedor ni por un jefe de cuentas.",
  },
  {
    q: "¿Y si solo quiero el agente de WhatsApp?",
    a: "Es un producto aparte, listo para usar: allok CRM. Tiene su propia página, con sus planes y sus precios.",
  },
] as const;

/**
 * «Cómo trabajo» (/a-medida): Adrián se posiciona como forward deployed engineer, para negocios más
 * grandes. Describe el modo de trabajo, sin clientes ni cifras que no existan.
 */
export const FDE = {
  titulo: "Un ingeniero dentro de tu operación.",
  bajada: "En inglés se llama forward deployed engineer. No espera una lista de requisitos: va adonde está el problema, mira cómo se hace el trabajo y construye ahí.",
  antes: [
    ["Escribes un documento con lo que quieres", "Miro cómo trabaja tu gente y te digo qué falta"],
    ["Te explican el avance en una reunión", "Ves la pantalla y el precio cerrado antes de que exista el código"],
    ["Cambias tus sistemas por uno nuevo", "Conecto los que ya usas y construyo solo lo que falta"],
    ["Termina cuando se entrega", "Termina cuando tu equipo lo usa"],
  ],
  pasos: [
    { titulo: "Entro", cuerpo: "Me siento con quien hace el trabajo. Veo los chats, las planillas y los sistemas como son." },
    { titulo: "Lo dibujo", cuerpo: "Te muestro la pantalla, el plazo y un precio cerrado. Decides antes de pagar." },
    { titulo: "Lo construyo", cuerpo: "Mis agentes de IA escriben buena parte del código. Yo reviso todo a mano." },
    { titulo: "Queda en uso", cuerpo: "Nada llega a tus clientes sin tu ok. Me quedo cuidando que siga funcionando." },
  ],
  senales: [
    "Tres personas cargan el mismo dato en tres lugares.",
    "Tu sistema llega hasta la mitad y el resto vive en Excel.",
    "Las decisiones esperan un reporte que alguien arma a mano.",
    "Quieres usar IA con tus datos y no sabes por dónde empezar.",
  ],
  /** Cómo se contrata (24 de diciembre de 2026): diagnóstico, sprint y mensualidad. La mensualidad no tiene precio público. */
  contrato: {
    titulo: "Cómo empezamos.",
    pasos: [
      { titulo: "Diagnóstico", precio: "Gratis, 45 minutos", cuerpo: "Me cuentas cómo trabaja tu equipo. Te llevas los tres procesos donde más tiempo o plata se pierde, y cuál conviene atacar primero." },
      { titulo: "Sprint", precio: `Desde ${DESDE}, precio cerrado`, cuerpo: "Dos semanas para sacarle a tu equipo un proceso de encima con agentes de IA. Medimos cómo estaba antes y cómo queda." },
      { titulo: "Operación", precio: "Mensualidad que acordamos en el sprint", cuerpo: "Los agentes siguen trabajando. Yo los cuido, reviso lo que deciden y los mejoro cada mes." },
    ],
  },
} as const;
