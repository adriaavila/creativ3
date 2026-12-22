import { notFound } from "next/navigation";
import Cuaderno from "@/components/buenas-manos/paginas/Cuaderno";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("cuaderno", "en");

export default async function Page({ params }: PageProps<"/[locale]/notebook">) {
  if ((await params).locale !== "en") notFound();
  return <Cuaderno idioma="en" />;
}
