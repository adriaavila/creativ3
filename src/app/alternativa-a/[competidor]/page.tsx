import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Comparacion } from "@/components/buenas-manos/paginas/Agente";
import { COMPARISONS, seoMetadata } from "@/lib/seo-pages";

/** Sólo las comparaciones que existen; cualquier otra da 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  // Kommo tiene su propia página (alternativa-a/kommo): «La factura».
  return COMPARISONS.filter((page) => page.slug !== "kommo").map((page) => ({ competidor: page.slug }));
}

const find = (slug: string) => COMPARISONS.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps<"/alternativa-a/[competidor]">): Promise<Metadata> {
  const page = find((await params).competidor);
  return page ? seoMetadata(page) : {};
}

export default async function Page({ params }: PageProps<"/alternativa-a/[competidor]">) {
  const page = find((await params).competidor);
  if (!page) notFound();
  return <Comparacion page={page} />;
}
