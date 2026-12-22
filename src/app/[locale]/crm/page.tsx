import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/producto/ProductPage";
import { PRODUCT_COPY, PRODUCT_PATH } from "@/lib/producto";

// /en/crm: la página de allok CRM en inglés. En español es /crm, así que
// /es/crm no existe.

export function generateStaticParams() {
  return [{ locale: "en" }];
}

const t = PRODUCT_COPY.en;

export const metadata: Metadata = {
  title: { absolute: t.meta.title },
  description: t.meta.description,
  alternates: { canonical: PRODUCT_PATH.en, languages: { es: PRODUCT_PATH.es, en: PRODUCT_PATH.en, "x-default": PRODUCT_PATH.es } },
  openGraph: { title: t.meta.title, description: t.meta.description, url: PRODUCT_PATH.en, siteName: "allok", type: "website", locale: "en" },
  twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
};

export default async function Page({ params }: PageProps<"/[locale]/crm">) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  return <ProductPage locale="en" />;
}
