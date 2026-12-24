import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Obra from "@/components/buenas-manos/paginas/Obra";
import { OBRAS_ARTE, buscaObra } from "@/lib/galeria";
import { metadatos } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return OBRAS_ARTE.map((o) => ({ slug: o.slug.es }));
}

export async function generateMetadata({ params }: PageProps<"/galeria/[slug]">): Promise<Metadata> {
  const obra = buscaObra((await params).slug, "es");
  if (!obra) return {};
  return metadatos({
    pagina: "galeria",
    idioma: "es",
    slug: obra.slug,
    titulo: `${obra.titulo.es} · allok`,
    descripcion: `${obra.ve.es} ${obra.gesto.es}`,
    imagen: `/galeria/${obra.id}.jpg`,
  });
}

export default async function Page({ params }: PageProps<"/galeria/[slug]">) {
  const { slug } = await params;
  const obra = buscaObra(slug, "es");
  if (!obra) notFound();
  return <Obra idioma="es" obra={obra} />;
}
