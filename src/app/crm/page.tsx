import type { Metadata } from "next";
import ProductPage from "@/components/producto/ProductPage";
import { PRODUCT_COPY, PRODUCT_PATH } from "@/lib/producto";

// /crm: la página de allok CRM en español (Adrián, 2026-12-22: «que sea allok
// CRM en vez de producto»). La versión en inglés vive en /en/crm; las dos salen
// de lib/producto.ts.

const t = PRODUCT_COPY.es;

export const metadata: Metadata = {
  title: { absolute: t.meta.title },
  description: t.meta.description,
  alternates: { canonical: PRODUCT_PATH.es, languages: { es: PRODUCT_PATH.es, en: PRODUCT_PATH.en, "x-default": PRODUCT_PATH.es } },
  openGraph: { title: t.meta.title, description: t.meta.description, url: PRODUCT_PATH.es, siteName: "allok", type: "website", locale: "es" },
  twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
};

export default function Page() {
  return <ProductPage locale="es" />;
}
