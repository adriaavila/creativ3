import type { Metadata } from "next";
import { Ofertas, Shell } from "@/components/agencia-web/parts";

// Las ofertas sueltas de allok (20 de diciembre de 2026).

export const metadata: Metadata = {
  title: { absolute: "Productos y servicios · allok" },
  description: "El agente de IA para WhatsApp, listo para usar desde US$49 al mes, y proyectos a medida desde US$500.",
  alternates: { canonical: "/productos" },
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
