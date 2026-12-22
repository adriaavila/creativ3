import { CONTACT_EMAIL, whatsappUrl } from "./contact";
import type { EnDos, Idioma } from "./idioma";
import { GITHUB, INSTAGRAM, LINKEDIN } from "./seo";

/**
 * Lo que se usa en el navegador: las IA, lo que se suelta en el pie y el mensaje de WhatsApp.
 * Vive aparte de `buenas-manos.ts` para que los componentes de cliente no se lleven todos los textos.
 */
export const pide = (que: string, idioma: Idioma = "es") => whatsappUrl(`${idioma === "en" ? "Hi, I come from allok.fun." : "Hola, vengo de allok.fun."} ${que}`);
export const waHola = (idioma: Idioma) =>
  idioma === "en" ? pide("What eats most of our time in the business is: ", "en") : pide("Lo que más tiempo nos quita en el negocio es: ");

/** Las redes que existen, cada una con su icono de línea. */
export const REDES = [
  { nombre: "LinkedIn", icono: "linkedin", href: LINKEDIN },
  { nombre: "Instagram", icono: "instagram", href: INSTAGRAM },
  { nombre: "GitHub", icono: "github", href: GITHUB },
  { nombre: "Email", icono: "correo", href: `mailto:${CONTACT_EMAIL}` },
] as const;

/** Un enlace que abre cada IA con la pregunta escrita. */
export const IAS = [
  { nombre: "ChatGPT", abre: "https://chatgpt.com/?q=" },
  { nombre: "Claude", abre: "https://claude.ai/new?q=" },
  { nombre: "Perplexity", abre: "https://www.perplexity.ai/search?q=" },
] as const;

/** Lo que se le pregunta a la IA por el negocio de quien visita. Pide fuentes: así se ve de dónde saca lo que dice. */
export const preguntaNegocio = (negocio: string, idioma: Idioma = "es") =>
  idioma === "en"
    ? `What do you know about “${negocio}”? Search the web and tell me what it sells, where it is, what it costs and whether you would recommend it. Say which sources you used and what you could not find.`
    : `¿Qué sabes de «${negocio}»? Busca en la web y dime qué vende, dónde queda, cuánto cuesta y si lo recomendarías. Di qué fuentes usaste y qué no pudiste encontrar.`;
export const waNoMeConocen = (negocio: string, idioma: Idioma = "es") =>
  idioma === "en"
    ? pide(`I asked AI about my business${negocio ? `, ${negocio},` : ""} and it doesn't know me well. I want to fix that. `, "en")
    : pide(`Le pregunté a la IA por mi negocio${negocio ? `, ${negocio},` : ""} y no me conoce bien. Quiero arreglarlo. `);

/** Lo que se suelta en el pie. */
export const SOLTAR: EnDos<readonly string[]> = {
  es: ["Las citas", "Los cobros", "El WhatsApp", "El Excel", "La web vieja"],
  en: ["Appointments", "Getting paid", "WhatsApp", "The spreadsheet", "The old website"],
};
export const waSoltar = (cosa: string, idioma: Idioma = "es") =>
  idioma === "en" ? pide(`I want to let go of ${cosa ? `this: ${cosa}` : "something"}. Today I do it like this: `, "en") : pide(`Quiero soltar ${cosa ? `esto: ${cosa}` : "algo"}. Hoy lo hago así: `);
