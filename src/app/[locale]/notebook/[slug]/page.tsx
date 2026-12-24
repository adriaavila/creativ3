import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nota from "@/components/buenas-manos/paginas/Nota";
import { NOTAS, buscaNota } from "@/lib/cuaderno";
import { metadatos, ruta } from "@/lib/idioma";

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTAS.map((n) => ({ locale: "en", slug: n.slug.en }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/notebook/[slug]">): Promise<Metadata> {
  const nota = buscaNota((await params).slug, "en");
  if (!nota) return {};
  return metadatos({
    pagina: "cuaderno",
    idioma: "en",
    slug: nota.slug,
    titulo: `${nota.titulo.en} · allok`,
    descripcion: nota.cuerpo.en[0]!,
    tipo: "article",
    imagen: `${ruta("cuaderno", "en", nota.slug)}/imagen`,
  });
}

export default async function Page({ params }: PageProps<"/[locale]/notebook/[slug]">) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();
  const nota = buscaNota(slug, "en");
  if (!nota) notFound();
  return <Nota idioma="en" nota={nota} />;
}
