import type { EnDos } from "./idioma";

/**
 * La galería: seis obras que se tocan (Adrián, 22 de diciembre de 2026: «un foco en cada obra, con pocas
 * letras, como si estuvieras visitando una muestra de arte»). Cada ficha dice lo que diría la de un museo:
 * el título, de qué está hecha, el año y qué se hace con las manos.
 *
 * Para colgar otra: su módulo en `components/galeria/obras`, su línea en `Lienzo.tsx` y su ficha aquí.
 */
export type ObraId = "aftertouch" | "te-toca" | "distancia" | "letras" | "todavia" | "un-dia";
export type FichaObra = {
  id: ObraId;
  slug: EnDos<string>;
  titulo: EnDos<string>;
  /** De qué está hecha, en una línea. */
  tecnica: EnDos<string>;
  ano: string;
  /** Lo que se hace con las manos. */
  gesto: EnDos<string>;
  /** Lo que se ve, para quien no la ve. */
  ve: EnDos<string>;
  /** El color de la obra, mientras llega el lienzo. */
  fondo: string;
  /** El ancho sobre el alto, colgada en la pared. */
  forma: number;
};

export const OBRAS_ARTE: readonly FichaObra[] = [
  {
    id: "aftertouch",
    slug: { es: "aftertouch", en: "aftertouch" },
    titulo: { es: "Aftertouch", en: "Aftertouch" },
    tecnica: { es: "Hilos sobre el horizonte real del Ávila, Caracas", en: "Threads on the true skyline of El Ávila, Caracas" },
    ano: "2026",
    gesto: { es: "Tira de un hilo y suéltalo.", en: "Pull a thread and let go." },
    ve: { es: "Las montañas del Ávila dibujadas con cientos de hilos dorados sobre azul noche.", en: "The mountains of El Ávila drawn with hundreds of golden threads on midnight blue." },
    fondo: "#07152c",
    forma: 1.6,
  },
  {
    id: "te-toca",
    slug: { es: "te-toca", en: "your-move" },
    titulo: { es: "Te toca", en: "Your move" },
    tecnica: { es: "Una mano de piel y otra de metal", en: "One hand of skin, one of metal" },
    ano: "2026",
    gesto: { es: "Mantén apretado para juntarlas.", en: "Press and hold to bring them together." },
    ve: { es: "Una mano humana y una mano de robot, sobre negro, a punto de tocarse.", en: "A human hand and a robot hand, on black, about to touch." },
    fondo: "#0b0d0e",
    forma: 1.9,
  },
  {
    id: "distancia",
    slug: { es: "distancia", en: "distance" },
    titulo: { es: "Distancia", en: "Distance" },
    tecnica: { es: "Una montaña que se separa de sí misma", en: "A mountain moving away from itself" },
    ano: "2026",
    gesto: { es: "Muévete de lado a lado.", en: "Move from side to side." },
    ve: { es: "Una cordillera de hilos dorados que se abre en dos crestas.", en: "A ridge of golden threads that opens into two." },
    fondo: "#07152c",
    forma: 1.25,
  },
  {
    id: "letras",
    slug: { es: "letras-al-viento", en: "type-weather" },
    titulo: { es: "Letras al viento", en: "Type weather" },
    tecnica: { es: "Tipografía con peso, aire y memoria", en: "Type with weight, air and memory" },
    ano: "2026",
    gesto: { es: "Empuja las letras. Con teclado, escribe tu palabra.", en: "Push the letters. On a keyboard, type your own." },
    ve: { es: "La palabra «suéltalo» en blanco sobre azul; las letras se apartan de la mano y vuelven.", en: "The words “let go” in white on blue; the letters move away from your hand and come back." },
    fondo: "#1f4bff",
    forma: 1.9,
  },
  {
    id: "todavia",
    slug: { es: "todavia", en: "still" },
    titulo: { es: "Todavía", en: "Still" },
    tecnica: { es: "Luz detrás de una cortina de hilos", en: "Light behind a curtain of threads" },
    ano: "2026",
    gesto: { es: "Lleva la luz. Toca para tejer otra.", en: "Carry the light. Tap to weave another." },
    ve: { es: "Una luz amarilla detrás de hilos azules y rojos que ondulan sobre fondo oscuro.", en: "A yellow light behind blue and red threads waving over a dark ground." },
    fondo: "#07152c",
    forma: 0.86,
  },
  {
    id: "un-dia",
    slug: { es: "un-dia", en: "one-day" },
    titulo: { es: "Un día", en: "One day" },
    tecnica: { es: "Un cielo entero en un solo gesto", en: "A whole sky in a single gesture" },
    ano: "2026",
    gesto: { es: "Arrastra el sol.", en: "Drag the sun." },
    ve: { es: "Un sol sobre el agua; al moverlo, el cielo pasa del amanecer al atardecer.", en: "A sun over water; as it moves, the sky goes from dawn to dusk." },
    fondo: "#1b3f96",
    forma: 1.6,
  },
];

export const buscaObra = (slug: string, idioma: "es" | "en") => OBRAS_ARTE.find((o) => o.slug[idioma] === slug);
