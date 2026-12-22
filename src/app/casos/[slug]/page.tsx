import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Historia from "@/components/buenas-manos/paginas/Historia";
import { CASOS, casoBySlug } from "@/lib/casos";
import { historia } from "@/lib/casos.en";
import { metadatos } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/casos/[slug]">): Promise<Metadata> {
  const caso = casoBySlug((await params).slug);
  if (!caso) return {};
  const c = historia(caso, "es");
  return metadatos({
    pagina: "historias",
    idioma: "es",
    slug: c.slug,
    titulo: `${c.client}: ${c.headline}`,
    descripcion: `${c.sector}. ${c.problem} ${c.outcome}`,
    tipo: "article",
    imagen: c.cover.src,
  });
}

export default async function Page({ params }: PageProps<"/casos/[slug]">) {
  const { slug } = await params;
  const caso = casoBySlug(slug);
  if (!caso) notFound();
  return <Historia idioma="es" base={caso} />;
}
