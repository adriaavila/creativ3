import type { Ciudad } from "./ranking";

/**
 * Las mediciones. Vacías hasta que se mida de verdad: la página de cada ciudad
 * dice «medición en curso» mientras `publicado` no tenga fecha. Nunca se
 * cargan datos de ejemplo aquí: lo que está en este archivo sale en allok.fun.
 */
export const CIUDADES: Ciudad[] = [
  { slug: "tarija", nombre: "Tarija", pais: "Bolivia", zona: "America/La_Paz", negocios: [] },
  { slug: "bogota", nombre: "Bogotá", pais: "Colombia", zona: "America/Bogota", negocios: [] },
  { slug: "medellin", nombre: "Medellín", pais: "Colombia", zona: "America/Bogota", negocios: [] },
  { slug: "cdmx", nombre: "Ciudad de México", pais: "México", zona: "America/Mexico_City", negocios: [] },
];

export function ciudad(slug: string): Ciudad | undefined {
  return CIUDADES.find((c) => c.slug === slug);
}

export function buscarNota(codigo: string) {
  for (const c of CIUDADES) {
    const negocio = c.negocios.find((n) => n.codigo === codigo);
    if (negocio) return { ciudad: c, negocio };
  }
  return undefined;
}
