import type { ReactNode } from "react";
import { penFonts } from "@/components/pen/fonts";
import { otro, ruta, type EnDos, type Idioma, type Pagina } from "@/lib/idioma";
import Cabecera from "./Cabecera";
import Pie from "./Pie";
import WhatsAppFijo from "./WhatsAppFijo";
import "@/components/pen/pen.css";
import "./buenas-manos.css";
import "./historias.css";

type Props = { idioma: Idioma; pagina: Pagina; slug?: string | EnDos<string>; manos?: boolean; children: ReactNode };

/** El marco de todas las páginas: la misma cabecera, el mismo cierre y el salto a esta página en el otro idioma. */
export default function Marco({ idioma, pagina, slug, manos = false, children }: Props) {
  const cambia = ruta(pagina, otro(idioma), slug);
  return (
    <div className={`pen bm ${penFonts}`} lang={idioma}>
      <Cabecera idioma={idioma} activa={pagina} cambia={cambia} />
      <main>{children}</main>
      <Pie idioma={idioma} cambia={cambia} manos={manos} />
      <WhatsAppFijo idioma={idioma} />
    </div>
  );
}
