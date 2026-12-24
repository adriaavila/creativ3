import type { MetadataRoute } from "next";
import { CASOS } from "@/lib/casos";
import { NOTAS } from "@/lib/cuaderno";
import { OBRAS_ARTE } from "@/lib/galeria";
import { IDIOMAS, PAGINAS, ruta, type EnDos, type Pagina } from "@/lib/idioma";
import { PRODUCT_LOCALES, PRODUCT_PATH } from "@/lib/producto";
import { SITE_URL } from "@/lib/seo";
import { SEO_PAGES, seoPath } from "@/lib/seo-pages";

/**
 * Las páginas del sitio en sus dos idiomas, cada una con su hreflang; las comerciales y de búsqueda, que
 * están solo en español; y las legales que pide Meta para la integración de WhatsApp. /ops y el pago
 * quedan fuera a propósito: no son para buscadores.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const enDos = (pagina: Pagina, priority: number, slug?: string | EnDos<string>): MetadataRoute.Sitemap => {
    const languages = Object.fromEntries(IDIOMAS.map((i) => [i, `${SITE_URL}${ruta(pagina, i, slug)}`]));
    return IDIOMAS.map((i) => ({ url: languages[i]!, lastModified: now, changeFrequency: "monthly", priority, alternates: { languages } }));
  };
  const sitio: MetadataRoute.Sitemap = [
    ...(Object.keys(PAGINAS) as Pagina[]).flatMap((p) => enDos(p, p === "inicio" ? 1 : 0.9)),
    ...CASOS.flatMap((c) => enDos("historias", 0.8, c.slug)),
    ...OBRAS_ARTE.flatMap((o) => enDos("galeria", 0.7, o.slug)),
    ...NOTAS.flatMap((n) => enDos("cuaderno", 0.6, n.slug)),
  ];

  const core: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/precio`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/agente-whatsapp`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    // allok CRM, en sus dos idiomas (lib/producto.ts).
    ...PRODUCT_LOCALES.map((l) => ({
      url: `${SITE_URL}${PRODUCT_PATH[l]}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.95,
      alternates: { languages: Object.fromEntries(PRODUCT_LOCALES.map((x) => [x, `${SITE_URL}${PRODUCT_PATH[x]}`])) },
    })),
  ];

  const legal: MetadataRoute.Sitemap = [
    "/es/privacidad",
    "/en/privacy",
    "/es/terminos",
    "/en/terms",
    "/eliminacion-de-datos",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  // Las comparaciones y las páginas por tipo de negocio (`src/lib/seo-pages.ts`).
  const seo: MetadataRoute.Sitemap = SEO_PAGES.map((page) => ({
    url: `${SITE_URL}${seoPath(page)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...sitio, ...core, ...seo, ...legal];
}
