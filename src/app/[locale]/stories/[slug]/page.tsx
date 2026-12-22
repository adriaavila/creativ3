import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Historia from "@/components/buenas-manos/paginas/Historia";
import { CASOS, casoBySlug } from "@/lib/casos";
import { historia } from "@/lib/casos.en";
import { metadatos } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASOS.map((c) => ({ locale: "en", slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/stories/[slug]">): Promise<Metadata> {
  const caso = casoBySlug((await params).slug);
  if (!caso) return {};
  const c = historia(caso, "en");
  return metadatos({
    pagina: "historias",
    idioma: "en",
    slug: c.slug,
    titulo: `${c.client}: ${c.headline}`,
    descripcion: `${c.sector}. ${c.problem} ${c.outcome}`,
    tipo: "article",
    imagen: c.cover.src,
  });
}

export default async function Page({ params }: PageProps<"/[locale]/stories/[slug]">) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();
  const caso = casoBySlug(slug);
  if (!caso) notFound();
  return <Historia idioma="en" base={caso} />;
}
