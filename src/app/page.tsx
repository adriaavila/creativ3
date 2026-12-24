import Portada from "@/components/buenas-manos/paginas/Portada";
import { metaDe } from "@/components/buenas-manos/paginas/meta";

export const metadata = metaDe("inicio", "es");

export default function Page() {
  return <Portada idioma="es" />;
}
