import Cuaderno from "@/components/buenas-manos/paginas/Cuaderno";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("cuaderno", "es");

export default function Page() {
  return <Cuaderno idioma="es" />;
}
