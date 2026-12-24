import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Obra from "@/components/buenas-manos/paginas/Obra";
import { OBRAS_ARTE, buscaObra } from "@/lib/galeria";
import { metadatos } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return OBRAS_ARTE.map((o) => ({ locale: "en", slug: o.slug.en }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery/[slug]">): Promise<Metadata> {
  const obra = buscaObra((await params).slug, "en");
  if (!obra) return {};
  return metadatos({
    pagina: "galeria",
    idioma: "en",
    slug: obra.slug,
    titulo: `${obra.titulo.en} · allok`,
    descripcion: `${obra.ve.en} ${obra.gesto.en}`,
    imagen: `/galeria/${obra.id}.jpg`,
  });
}

export default async function Page({ params }: PageProps<"/[locale]/gallery/[slug]">) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();
  const obra = buscaObra(slug, "en");
  if (!obra) notFound();
  return <Obra idioma="en" obra={obra} />;
}
