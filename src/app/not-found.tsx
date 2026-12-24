import type { Metadata } from "next";
import Link from "next/link";
import Marco from "@/components/buenas-manos/Marco";
import { ruta } from "@/lib/idioma";

export const metadata: Metadata = {
  title: { absolute: "Aquí no hay nada · allok" },
  robots: { index: false },
};

/** La página que no existe, en los dos idiomas a la vez: aquí no se sabe de cuál venía. */
export default function NotFound() {
  return (
    <Marco idioma="es" pagina="inicio">
      <section className="bm-abre bm-nada" aria-labelledby="bm-nada-t">
        <h1 id="bm-nada-t" className="bm-h1">
          Aquí no hay nada.
        </h1>
        <p>Esta página no existe o se mudó.</p>
        <p lang="en">This page doesn&apos;t exist or has moved.</p>
        <nav aria-label="Salidas">
          <Link className="bm-btn" href={ruta("inicio", "es")}>
            Ir al inicio
          </Link>
          <Link className="bm-enlace" href={ruta("galeria", "es")}>
            Tocar las obras
          </Link>
          <Link className="bm-enlace" href={ruta("inicio", "en")} hrefLang="en" lang="en">
            Go home in English
          </Link>
        </nav>
      </section>
    </Marco>
  );
}
