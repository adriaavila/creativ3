import type { Metadata } from "next";
import { Ofertas, Shell } from "@/components/agencia-proto/parts";

// Las ofertas sueltas, fuera de la portada de agencia. Prototipo, no se indexa.

export const metadata: Metadata = {
  title: { absolute: "Productos · Prototipo agencia · allok" },
  robots: { index: false, follow: false },
};

export default function OfertasIndice() {
  return (
    <Shell>
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">Productos y servicios</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          Lo listo para usar y <em>lo hecho a medida.</em>
        </h1>
        <p className="ag-lead">Cada oferta tiene su página, su precio y su forma de empezar.</p>
      </section>
      <Ofertas titulo="Elige por dónde empezar" />
    </Shell>
  );
}
