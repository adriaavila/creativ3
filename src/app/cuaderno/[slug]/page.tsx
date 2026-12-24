import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nota from "@/components/buenas-manos/paginas/Nota";
import { NOTAS, buscaNota } from "@/lib/cuaderno";
import { metadatos, ruta } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTAS.map((n) => ({ slug: n.slug.es }));
}

export async function generateMetadata({ params }: PageProps<"/cuaderno/[slug]">): Promise<Metadata> {
  const nota = buscaNota((await params).slug, "es");
  if (!nota) return {};
  return metadatos({
    pagina: "cuaderno",
    idioma: "es",
    slug: nota.slug,
    titulo: `${nota.titulo.es} · allok`,
    descripcion: nota.cuerpo.es[0]!,
    tipo: "article",
    imagen: `${ruta("cuaderno", "es", nota.slug)}/imagen`,
  });
}

export default async function Page({ params }: PageProps<"/cuaderno/[slug]">) {
  const { slug } = await params;
  const nota = buscaNota(slug, "es");
  if (!nota) notFound();
  return <Nota idioma="es" nota={nota} />;
}
