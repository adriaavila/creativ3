import Productos from "@/components/buenas-manos/paginas/Productos";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("productos", "es");

export default function Page() {
  return <Productos idioma="es" />;
}
