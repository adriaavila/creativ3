import { redirect } from "next/navigation";
import Portada from "@/components/buenas-manos/paginas/Portada";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("inicio", "en");

/** /en es la portada en inglés. El español vive en la raíz, así que /es lleva allá. */
export default async function Page({ params }: PageProps<"/[locale]">) {
  if ((await params).locale !== "en") redirect("/");
  return <Portada idioma="en" />;
}
