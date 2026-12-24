import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Sector } from "@/components/buenas-manos/paginas/Agente";
import { VERTICALS, seoMetadata } from "@/lib/seo-pages";

/** Sólo los sectores que existen; cualquier otro da 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return VERTICALS.map((page) => ({ sector: page.slug }));
}

const find = (slug: string) => VERTICALS.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps<"/whatsapp-para/[sector]">): Promise<Metadata> {
  const page = find((await params).sector);
  return page ? seoMetadata(page) : {};
}

export default async function Page({ params }: PageProps<"/whatsapp-para/[sector]">) {
  const page = find((await params).sector);
  if (!page) notFound();
  return <Sector page={page} />;
}
