import { notFound } from "next/navigation";
import Productos from "@/components/buenas-manos/paginas/Productos";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("productos", "en");

export default async function Page({ params }: PageProps<"/[locale]/products">) {
  if ((await params).locale !== "en") notFound();
  return <Productos idioma="en" />;
}
