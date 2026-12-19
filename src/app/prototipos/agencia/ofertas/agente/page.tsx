import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/agencia-proto/parts";
import { BASE, PLANES } from "@/lib/agencia-proto";
import { SITE_AGENT_CONTACT, SITE_REGISTER } from "@/lib/pen-site";

// La oferta del agente de WhatsApp en su página. Al construir, la portada de producto
// de hoy (`/`) pasaría aquí con sus secciones. Precios: escalera aprobada el 19 de diciembre.

export const metadata: Metadata = {
  title: { absolute: "Agente de IA para WhatsApp · Prototipo agencia · allok" },
  robots: { index: false, follow: false },
};

export default function Agente() {
  return (
    <Shell>
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">Producto · allok Agente</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          Un agente de IA para <em data-pen="underline">tu WhatsApp.</em>
        </h1>
        <p className="ag-lead">Contesta, agenda y anota cada venta. Tú entras solo cuando de verdad hace falta. Pruébalo 7 días gratis, sin tarjeta.</p>
        <div className="ag-ctas">
          <a className="pen-btn is-big" href={SITE_REGISTER}>
            Empieza gratis
          </a>
          <a className="ag-link" href={SITE_AGENT_CONTACT} target="_blank" rel="noopener noreferrer">
            Habla con el agente →
          </a>
        </div>
      </section>

      <section className="ag-section" aria-labelledby="planes-title">
        <header className="ag-head">
          <h2 id="planes-title" className="ag-h2">
            Tres planes. <em>Elige por tamaño.</em>
          </h2>
        </header>
        <div className="ag-plans">
          {PLANES.map((p) => (
            <article key={p.nombre} className={`ag-plan ${"destacado" in p && p.destacado ? "is-pick" : ""}`}>
              <p className="ag-plan-note">{p.nota}</p>
              <h3 className="ag-plan-name">{p.nombre}</h3>
              <p className="ag-plan-price">
                US${p.precio}
                <span> /mes</span>
              </p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="ag-muted ag-plans-foot">
          Al año pagas 10 meses y usas 12. ¿Necesitas algo más grande o a tu manera? Eso es un <a href={`${BASE}/ofertas/a-medida`}>proyecto a medida</a>.
        </p>
      </section>

      <section className="ag-section ag-split" aria-labelledby="hoy-title">
        <h2 id="hoy-title" className="ag-h2">
          Lo que hoy está en <em>la portada.</em>
        </h2>
        <div className="ag-prose">
          <p>
            Al construir, el sitio de producto que hoy vive en allok.fun (manos, momentos, la factura contra Kommo, preguntas) se muda a
            esta página con todas sus secciones. Esta versión solo muestra la oferta y el precio.
          </p>
          <p>
            <Link className="ag-link" href="/">
              Ver el sitio de producto de hoy →
            </Link>
          </p>
        </div>
      </section>
    </Shell>
  );
}
