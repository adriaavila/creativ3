import type { Metadata } from "next";
import { Shell } from "@/components/agencia-proto/parts";
import { BASE, OFERTAS, OPCIONES } from "@/lib/agencia-proto";

// Índice de los prototipos de la web de agencia (19 de diciembre de 2026). No se
// indexa y no está en el menú: es para que Adrián compare y elija.

export const metadata: Metadata = {
  title: { absolute: "Prototipos · web de agencia · allok" },
  robots: { index: false, follow: false },
};

export default function Indice() {
  return (
    <Shell>
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">Prototipos · no publicados</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          La agencia al frente. Los productos, <em>en su página.</em>
        </h1>
        <p className="ag-lead">
          Tres portadas para allok.fun con tus proyectos contando una historia, y las ofertas sueltas que salen de la portada. Todas usan
          el papel, la tinta y la línea de siempre, y los proyectos reales con su estado.
        </p>
      </section>

      <section className="ag-section" aria-labelledby="opciones-title">
        <header className="ag-head">
          <h2 id="opciones-title" className="ag-h2">
            Tres <em>portadas.</em>
          </h2>
        </header>
        <div className="ag-options">
          {OPCIONES.map((o) => (
            <a key={o.slug} className="ag-option" href={`${BASE}/${o.slug}`}>
              <span className="ag-option-letter">{o.letra}</span>
              <span className="ag-option-name">{o.nombre}</span>
              <span className="ag-option-idea">{o.idea}</span>
              <span className="ag-link">Abrir →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="ag-section" aria-labelledby="ofertas-title">
        <header className="ag-head">
          <h2 id="ofertas-title" className="ag-h2">
            Las ofertas, <em>una por página.</em>
          </h2>
          <p className="ag-muted">El menú «Productos» lleva a <a href={`${BASE}/ofertas`}>este índice</a>.</p>
        </header>
        <div className="ag-offers">
          {OFERTAS.map((of) => (
            <a key={of.id} className="ag-offer" href={of.href}>
              <span className="ag-offer-tag">{of.etiqueta}</span>
              <span className="ag-offer-name">{of.nombre}</span>
              <span className="ag-offer-line">{of.linea}</span>
              <span className="ag-offer-price">{of.precio} →</span>
            </a>
          ))}
        </div>
      </section>
    </Shell>
  );
}
