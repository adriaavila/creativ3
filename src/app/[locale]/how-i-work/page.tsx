import { notFound } from "next/navigation";
import ComoTrabajo from "@/components/buenas-manos/paginas/ComoTrabajo";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("comoTrabajo", "en");

export default async function Page({ params }: PageProps<"/[locale]/how-i-work">) {
  if ((await params).locale !== "en") notFound();
  return <ComoTrabajo idioma="en" />;
}
