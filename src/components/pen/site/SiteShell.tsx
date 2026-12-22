import type { ReactNode } from "react";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { ruta } from "@/lib/idioma";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";
import "@/components/pen/variants.css";
import "@/components/pen/site.css";
import "@/components/pen/marco-nuevo.css";

/**
 * Lo que comparten las páginas del agente: la línea, y la cabecera y el pie de todo el sitio. Son solo en
 * español, como el producto: el otro idioma de la cabecera lleva a Productos. Traen su propio final, así
 * que el pie va sin las manos.
 */
export default function SiteShell({ home = false, children }: { home?: boolean; children: ReactNode }) {
  const cambia = ruta("productos", "en");
  return (
    <div className={`pen is-site ${home ? "is-home" : "is-page"} ${penFonts}`} lang="es">
      <PenLine />
      <Cabecera activa="productos" cambia={cambia} />
      <main data-claro>{children}</main>
      <Pie cambia={cambia} manos={false} />
      <WhatsAppFijo />
    </div>
  );
}
