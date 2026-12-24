import type { Ciudad } from "./ranking";

/**
 * ¡OJO! ESTE REPOSITORIO ES PÚBLICO. NO HAGAS COMMIT DE MEDICIONES REALES AQUÍ.
 *
 * Todo lo escrito en este archivo lo puede leer cualquiera en GitHub, también en
 * el historial aunque después se borre: el código de la nota privada, el nombre
 * y los tiempos de cada negocio, incluidos los que no aceptaron salir. Las
 * ciudades van con `negocios: []` (hay una prueba que lo exige) hasta que las
 * mediciones vivan fuera del repositorio.
 *
 * La página de cada ciudad dice «medición en curso» mientras `publicado` no
 * tenga fecha. Tampoco se cargan datos de ejemplo: sale en allok.fun.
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
