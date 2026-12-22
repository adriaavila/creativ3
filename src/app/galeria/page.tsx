import Galeria from "@/components/buenas-manos/paginas/Galeria";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("galeria", "es");

export default function Page() {
  return <Galeria idioma="es" />;
}
