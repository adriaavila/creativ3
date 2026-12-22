import { notFound } from "next/navigation";
import { NOTAS, buscaNota } from "@/lib/cuaderno";
import { notaCard } from "@/lib/og/nota-card";

// La imagen al compartir la nota: lo que se cree, tachado, y lo que se aprendió, subrayado.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return NOTAS.map((n) => ({ locale: "en", slug: n.slug.en }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const nota = buscaNota((await params).slug, "en");
  if (!nota) notFound();
  return notaCard(nota.cree.en, nota.titulo.en);
}
