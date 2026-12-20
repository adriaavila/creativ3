import type { Metadata } from "next";
import { Shell, Tarjeta } from "@/components/agencia-web/parts";
import { COMO, DESDE, PUERTAS, WA_MEDIDA, obra } from "@/lib/agencia-web";

// La oferta de proyectos de allok (20 de diciembre de 2026).

export const metadata: Metadata = {
  title: { absolute: "Proyectos a medida desde US$500 · allok" },
  description: "Webs, sistemas y agentes de IA hechos para tu negocio, con precio cerrado antes de empezar. Hablas con Adrián de principio a fin.",
  alternates: { canonical: "/a-medida" },
};

export default function AMedida() {
  return (
    <Shell>
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">Servicio · Proyectos a medida</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          Lo que tu negocio necesita, hecho a medida. <em data-pen="underline">Desde {DESDE}.</em>
        </h1>
        <p className="ag-lead">Una web, un sistema o un agente de IA. Precio cerrado antes de empezar, y hablas conmigo de principio a fin.</p>
        <div className="ag-ctas">
          <a className="pen-btn is-big" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
            Cuéntame qué necesitas
          </a>
        </div>
      </section>

      <section className="ag-section" id="trabajo" aria-labelledby="que-title">
        <header className="ag-head">
          <h2 id="que-title" className="ag-h2">
            Qué <em>construyo.</em>
          </h2>
        </header>
        {PUERTAS.map((p) => (
          <div key={p.id} className="ag-door is-flat">
            <header className="ag-door-head">
              <span className="ag-chapter-n">{p.n}</span>
              <h3 className="ag-h3">{p.nombre}</h3>
              <p className="ag-chapter-body">{p.cuerpo}</p>
            </header>
            <div className="ag-grid">
              {p.obras.slice(0, 3).map((id) => (
                <Tarjeta key={id} o={obra(id)} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="ag-section" id="historia" aria-labelledby="como-title">
        <header className="ag-head">
          <h2 id="como-title" className="ag-h2">
            Cómo <em>trabajo.</em>
          </h2>
        </header>
        <ol className="ag-steps">
          {COMO.map((s) => (
            <li key={s.n}>
              <span className="ag-step-n">{s.n}</span>
              <h3>{s.titulo}</h3>
              <p>{s.cuerpo}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ag-section ag-desde" aria-labelledby="desde-title">
        <h2 id="desde-title" className="ag-display is-mid" data-pen="loop">
          ¿Lo <em>hablamos?</em>
        </h2>
        <p className="ag-lead">Me escribes por WhatsApp, me cuentas qué te quita tiempo y te digo si es para software y cuánto costaría.</p>
        <div className="ag-ctas">
          <a className="pen-btn is-big" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
            Escríbeme
          </a>
        </div>
      </section>
    </Shell>
  );
}
