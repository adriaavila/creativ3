import { CONTACT_EMAIL, whatsappUrl } from "./contact";
import { GITHUB, INSTAGRAM, LINKEDIN } from "./seo";

/**
 * Lo que la portada usa en el navegador: las IA, lo que se suelta en el pie y el mensaje de WhatsApp.
 * Vive aparte de `buenas-manos.ts` para que los componentes de cliente no se lleven todos los textos.
 */
export const pide = (que: string) => whatsappUrl(`Hola, vengo de allok.fun. ${que}`);
export const WA_HOLA = pide("Lo que más tiempo nos quita en el negocio es: ");

/** Las redes que existen, cada una con su icono de línea. */
export const REDES = [
  { nombre: "LinkedIn", icono: "linkedin", href: LINKEDIN },
  { nombre: "Instagram", icono: "instagram", href: INSTAGRAM },
  { nombre: "GitHub", icono: "github", href: GITHUB },
  { nombre: "Correo", icono: "correo", href: `mailto:${CONTACT_EMAIL}` },
] as const;

/** Un enlace que abre cada IA con la pregunta escrita. */
export const IAS = [
  { nombre: "ChatGPT", abre: "https://chatgpt.com/?q=" },
  { nombre: "Claude", abre: "https://claude.ai/new?q=" },
  { nombre: "Perplexity", abre: "https://www.perplexity.ai/search?q=" },
] as const;

/** Lo que se le pregunta a la IA por el negocio de quien visita. Pide fuentes: así se ve de dónde saca lo que dice. */
export const preguntaNegocio = (negocio: string) =>
  `¿Qué sabes de «${negocio}»? Busca en la web y dime qué vende, dónde queda, cuánto cuesta y si lo recomendarías. Di qué fuentes usaste y qué no pudiste encontrar.`;
export const waNoMeConocen = (negocio: string) => pide(`Le pregunté a la IA por mi negocio${negocio ? `, ${negocio},` : ""} y no me conoce bien. Quiero arreglarlo. `);

/** Lo que se suelta en el pie. */
export const SOLTAR = ["Las citas", "Los cobros", "El WhatsApp", "El Excel", "La web vieja"] as const;
export const waSoltar = (cosa: string) => pide(`Quiero soltar ${cosa ? `esto: ${cosa}` : "algo"}. Hoy lo hago así: `);
