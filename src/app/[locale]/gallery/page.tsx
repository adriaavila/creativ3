import { notFound } from "next/navigation";
import Galeria from "@/components/buenas-manos/paginas/Galeria";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("galeria", "en");

export default async function Page({ params }: PageProps<"/[locale]/gallery">) {
  if ((await params).locale !== "en") notFound();
  return <Galeria idioma="en" />;
}
