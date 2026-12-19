import type { Metadata } from "next";
import { Desde, Ofertas, Shell, Tarjeta } from "@/components/agencia-proto/parts";
import { BASE, CAPITULOS, CUENTA, obra } from "@/lib/agencia-proto";

// Opción B «La historia»: cinco capítulos, cada proyecto donde pasó. Prototipo, no se indexa.

export const metadata: Metadata = {
  title: { absolute: "B · La historia · Prototipo agencia · allok" },
  robots: { index: false, follow: false },
};

export default function Historia() {
  return (
    <Shell opcion="B">
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">allok · Adrián Avila</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          Aprendí a ver dónde se atasca un negocio. <em data-pen="underline">Ahora lo destrabo</em> con software.
        </h1>
        <p className="ag-lead">
          De una fábrica de cerámica a agentes de IA: {CUENTA.piezas} proyectos, {CUENTA.enUso} en uso. Esta es la historia, en cinco
          capítulos.
        </p>
        <a className="ag-link" href="#historia">
          Empieza por el principio ↓
        </a>
      </section>

      <div id="historia">
        {CAPITULOS.map((c, i) => (
          <section key={c.n} className={`ag-section ag-chapter ${c.obras.length === 0 ? "is-text" : ""}`} id={i === 2 ? "trabajo" : undefined} aria-labelledby={`cap-${c.n}`}>
            <header className="ag-chapter-head">
              <span className="ag-chapter-n" data-pen={i === 0 ? "draw" : undefined}>
                {c.n}
              </span>
              <h2 id={`cap-${c.n}`} className="ag-h2">
                {c.titulo}
              </h2>
              <p className="ag-chapter-body">{c.cuerpo}</p>
            </header>
            {c.obras.length > 0 ? (
              <div className={`ag-grid ${c.obras.length === 1 ? "is-one" : c.obras.length === 2 ? "is-two" : c.obras.length === 4 ? "is-four" : ""}`}>
                {c.obras.map((id) => (
                  <Tarjeta key={id} o={obra(id)} grande={c.obras.length <= 2} />
                ))}
                {c.n === "05" ? (
                  <a className="ag-card ag-card-agent" href={`${BASE}/ofertas/agente`}>
                    <span className="ag-chat" aria-hidden="true">
                      <span className="ag-bubble is-in">Hola, ¿tienen turno el sábado?</span>
                      <span className="ag-bubble is-out">Sí, a las 10:00 o a las 12:30. ¿Cuál te anoto?</span>
                      <span className="ag-bubble is-in">10:00</span>
                      <span className="ag-bubble is-out">Listo, quedó agendado. Te escribo el viernes para confirmar.</span>
                    </span>
                    <span className="ag-card-meta">
                      <span className="ag-card-top">
                        <span>Producto propio · ejemplo</span>
                      </span>
                      <span className="ag-card-name">allok Agente</span>
                      <span className="ag-card-line">Un agente de IA que contesta tu WhatsApp. Desde US$49 al mes →</span>
                    </span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <section className="ag-section ag-chapter" aria-labelledby="cap-06">
        <header className="ag-chapter-head">
          <span className="ag-chapter-n">06</span>
          <h2 id="cap-06" className="ag-h2">
            Tu <em>turno.</em>
          </h2>
          <p className="ag-chapter-body">El próximo capítulo es tu negocio. Me cuentas qué se repite, dónde se atasca, y lo construimos.</p>
        </header>
      </section>
      <Desde />
      <Ofertas titulo="Si prefieres algo listo" />
    </Shell>
  );
}
