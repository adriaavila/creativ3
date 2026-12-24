import { notFound } from "next/navigation";
import Historias from "@/components/buenas-manos/paginas/Historias";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("historias", "en");

export default async function Page({ params }: PageProps<"/[locale]/stories">) {
  if ((await params).locale !== "en") notFound();
  return <Historias idioma="en" />;
}
