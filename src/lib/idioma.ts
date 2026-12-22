import type { Metadata } from "next";

/**
 * Los dos idiomas de allok.fun, con el mismo esquema que /producto: el español en la raíz y el inglés
 * bajo /en, con la dirección en su idioma (/casos y /en/stories). Cada página sale de un solo componente
 * que recibe `idioma`; aquí viven las direcciones, para que ningún enlace se escriba a mano.
 */
export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export type EnDos<T> = Record<Idioma, T>;

export const PAGINAS = {
  inicio: { es: "/", en: "/en" },
  productos: { es: "/productos", en: "/en/products" },
  historias: { es: "/casos", en: "/en/stories" },
  galeria: { es: "/galeria", en: "/en/gallery" },
  cuaderno: { es: "/cuaderno", en: "/en/notebook" },
  comoTrabajo: { es: "/a-medida", en: "/en/how-i-work" },
} as const satisfies Record<string, EnDos<string>>;
export type Pagina = keyof typeof PAGINAS;

export const otro = (idioma: Idioma): Idioma => (idioma === "es" ? "en" : "es");

/** La dirección de una página, o de algo dentro de ella. El `slug` puede cambiar con el idioma. */
export function ruta(pagina: Pagina, idioma: Idioma, slug?: string | EnDos<string>): string {
  const base = PAGINAS[pagina][idioma];
  if (!slug) return base;
  return `${base}/${typeof slug === "string" ? slug : slug[idioma]}`;
}

/** Canónica y hreflang: cada idioma apunta al otro y el español es el de siempre. */
export function alternas(pagina: Pagina, idioma: Idioma, slug?: string | EnDos<string>): NonNullable<Metadata["alternates"]> {
  const es = ruta(pagina, "es", slug);
  return { canonical: ruta(pagina, idioma, slug), languages: { es, en: ruta(pagina, "en", slug), "x-default": es } };
}

/** Los metadatos que comparten todas las páginas. Un `openGraph` propio reemplaza entero al del layout. */
export function metadatos(p: { pagina: Pagina; idioma: Idioma; titulo: string; descripcion: string; slug?: string | EnDos<string>; tipo?: "website" | "article"; imagen?: string }): Metadata {
  const { pagina, idioma, titulo, descripcion, slug, tipo = "website", imagen = "/hero/manos/compartir-sueltalo.jpg" } = p;
  const images = [imagen];
  return {
    title: { absolute: titulo },
    description: descripcion,
    alternates: alternas(pagina, idioma, slug),
    openGraph: { title: titulo, description: descripcion, url: ruta(pagina, idioma, slug), siteName: "allok", type: tipo, locale: idioma, images },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images },
  };
}

/** Las páginas que todavía están solo en español lo dicen en el enlace. */
export const enlaceA = (href: string, idioma: Idioma) =>
  href.startsWith("http")
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href, hrefLang: idioma === "en" && href.startsWith("/") && !href.startsWith("/en") && href !== "/llms.txt" ? "es" : undefined };
