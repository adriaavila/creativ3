import Historias from "@/components/buenas-manos/paginas/Historias";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("historias", "es");

export default function Page() {
  return <Historias idioma="es" />;
}
