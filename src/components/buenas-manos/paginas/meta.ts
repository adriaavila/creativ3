import type { Metadata } from "next";
import { DESDE } from "@/lib/agencia-web";
import { metadatos, type EnDos, type Idioma, type Pagina } from "@/lib/idioma";

/** El título y la descripción de cada página, en los dos idiomas. */
const META: Record<Pagina, EnDos<{ titulo: string; descripcion: string; imagen?: string }>> = {
  inicio: {
    es: { titulo: "allok · Apps, experiencias y agentes de IA para tu negocio", descripcion: `Un ingeniero que entra en tu operación y construye las apps, experiencias y agentes de IA que te dan resultados. Desde ${DESDE}, con precio cerrado.` },
    en: { titulo: "allok · Apps, experiences and AI agents for your business", descripcion: `An engineer who steps into your operation and builds the apps, experiences and AI agents that get you results. From ${DESDE}, at a fixed price.` },
  },
  productos: {
    es: { titulo: "Productos · allok", descripcion: "Software listo para usar: un agente de IA para WhatsApp desde US$49 al mes, Rei para administrar edificios y Nodria para docentes." },
    en: { titulo: "Products · allok", descripcion: "Software that is ready to use: an AI agent for WhatsApp from US$49 a month, Rei for building management and Nodria for teachers." },
  },
  historias: {
    es: { titulo: "Historias: qué se trababa y qué construí · allok", descripcion: "Una constructora, un edificio, una lavandería, una escuela de natación: qué se trababa en cada negocio, qué software construí adentro y cómo quedó, con capturas reales." },
    en: { titulo: "Stories: what was stuck and what I built · allok", descripcion: "A construction company, a building, a laundry, a swimming school: what was stuck in each business, the software I built inside it and how it turned out, with real screenshots." },
  },
  galeria: {
    es: { titulo: "Galería: por favor, toca las obras · allok", descripcion: "Seis obras interactivas hechas con código: hilos sobre el horizonte del Ávila, dos manos que se juntan, letras que empuja el viento y un sol que se arrastra.", imagen: "/galeria/aftertouch.jpg" },
    en: { titulo: "Gallery: please touch the art · allok", descripcion: "Six interactive pieces made with code: threads on the skyline of El Ávila, two hands that meet, letters pushed by the wind and a sun you can drag.", imagen: "/galeria/aftertouch.jpg" },
  },
  cuaderno: {
    es: { titulo: "Cuaderno: notas de lo que deja cada trabajo · allok", descripcion: "Notas cortas sobre construir software con IA dentro de un negocio: lo que se suele creer, tachado, y lo que se aprende haciéndolo." },
    en: { titulo: "Notebook: what each project teaches me · allok", descripcion: "Short notes on building software with AI inside a business: what people usually believe, crossed out, and what you learn by doing it." },
  },
  comoTrabajo: {
    es: { titulo: "Forward deployed engineer: un ingeniero dentro de tu operación · allok", descripcion: `Entro en tu operación, conecto los sistemas que ya usas y construyo el que falta: apps, experiencias y agentes de IA a medida, desde ${DESDE} con precio cerrado.` },
    en: { titulo: "Forward deployed engineer: an engineer inside your operation · allok", descripcion: `I step into your operation, connect the systems you already use and build the one that is missing: custom apps, experiences and AI agents, from ${DESDE} at a fixed price.` },
  },
};

export const metaDe = (pagina: Pagina, idioma: Idioma): Metadata => metadatos({ pagina, idioma, ...META[pagina][idioma] });
