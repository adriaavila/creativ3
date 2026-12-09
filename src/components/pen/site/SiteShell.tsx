import type { ReactNode } from "react";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import SiteFoot from "@/components/pen/site/SiteFoot";
import SiteNav from "@/components/pen/site/SiteNav";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";
import "@/components/pen/variants.css";
import "@/components/pen/site.css";

/**
 * Lo que comparten las páginas del sitio de producto: la línea, la barra con
 * los menús y el pie con el mapa. En la portada (`home`) la barra empieza en
 * tinta sobre las manos; en las demás páginas, en papel.
 */
export default function SiteShell({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return (
    <div className={`pen is-site ${home ? "is-home" : "is-page"} ${penFonts}`} lang="es" data-mk="on">
      <PenLine />
      <SiteNav home={home} />
      <main>{children}</main>
      <SiteFoot home={home} />
    </div>
  );
}
