import type { Metadata } from "next";
import { Desde, Ofertas, Shell, Tarjeta } from "@/components/agencia-proto/parts";
import Manos from "@/components/vitrina/Manos";
import ManosTrazo from "@/components/vitrina/ManosTrazo";
import { BASE, COMO, CUENTA, PUERTAS, WA_MEDIDA, obra } from "@/lib/agencia-proto";
import "@/styles/allok/tokens.css";
import "@/styles/allok/allok.css";
import "@/styles/allok/site.css";
import "@/components/pen/site.css";

// Opción C «El estudio»: las manos vuelven a la portada, ahora para la agencia. Prototipo, no se indexa.

export const metadata: Metadata = {
  title: { absolute: "C · El estudio · Prototipo agencia · allok" },
  robots: { index: false, follow: false },
};

// La misma regla de la portada: WebGL2 o trazo, antes de pintar.
const LIENZO =
  "(function(w,h){var n=navigator,c=n.connection,m=n.deviceMemory,k=n.hardwareConcurrency;h.classList.add(w.WebGL2RenderingContext&&!(c&&c.saveData)&&!(m<=2&&k<=4)?'lienzo-3d':'lienzo-trazo')})(window,document.documentElement)";

export default function Estudio() {
  return (
    <Shell opcion="C" dark>
      <section id="inicio" className="site-hero ag-ink-hero" aria-labelledby="ag-title">
        <script dangerouslySetInnerHTML={{ __html: LIENZO }} />
        <div className="site-hero-in">
          <h1 id="ag-title" className="site-display">
            Tu negocio, hecho software. En buenas <em>manos.</em>
          </h1>
          <div className="site-hero-row">
            <p className="site-lead">
              Webs, sistemas y agentes de IA a medida. {CUENTA.enUso} proyectos en uso hoy, hechos por un ingeniero que habla contigo de
              principio a fin.
            </p>
            <div className="site-hero-ctas">
              <a className="pen-btn is-big site-btn-paper" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
                Cuéntame tu proyecto
              </a>
              <a className="site-ghost" href="#trabajo">
                Ver el trabajo
              </a>
            </div>
          </div>
        </div>
        <div className="ak site-hands" data-theme="ink">
          <Manos pista="Toca las manos">
            <ManosTrazo fotos />
          </Manos>
          <p className="respuesta">Te toca.</p>
        </div>
        <div className="site-hero-in site-hero-base">
          <p className="site-hero-note">Proyectos a medida desde US$500</p>
        </div>
      </section>

      <div id="trabajo">
        {PUERTAS.map((p) => (
          <section key={p.id} className="ag-section ag-door" aria-labelledby={`door-${p.id}`}>
            <header className="ag-door-head">
              <span className="ag-chapter-n">{p.n}</span>
              <h2 id={`door-${p.id}`} className="ag-h2">
                {p.nombre}
              </h2>
              <p className="ag-chapter-body">{p.cuerpo}</p>
            </header>
            <div className="ag-grid">
              {p.obras.map((id) => (
                <Tarjeta key={id} o={obra(id)} />
              ))}
              {p.id === "agentes" ? (
                <a className="ag-card ag-card-agent" href={`${BASE}/ofertas/agente`}>
                  <span className="ag-chat" aria-hidden="true">
                    <span className="ag-bubble is-in">¿Cuánto cuesta y tienen turno hoy?</span>
                    <span className="ag-bubble is-out">Cuesta US$25. Hoy tengo a las 17:00. ¿Te lo dejo?</span>
                  </span>
                  <span className="ag-card-meta">
                    <span className="ag-card-top">
                      <span>Producto propio · ejemplo</span>
                    </span>
                    <span className="ag-card-name">allok Agente</span>
                    <span className="ag-card-line">El agente de WhatsApp, listo para usar. Desde US$49 al mes →</span>
                  </span>
                </a>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <section className="ag-section ag-split" id="historia" aria-labelledby="quien-title">
        <h2 id="quien-title" className="ag-h2">
          Nada sale sin mi ok. <em>Ni sin el tuyo.</em>
        </h2>
        <div className="ag-prose">
          <p>
            Soy Adrián Avila, ingeniero industrial. Medí la producción de una fábrica de cerámica en Tarija y pasé tres años en SAMER
            haciendo visibles con datos las compras, los costos y las obras. Ahí aprendí a ver un negocio como un sistema.
          </p>
          <p>Hoy, desde Venezuela, construyo con agentes de IA el software que lo destraba. Tú hablas conmigo, no con un equipo de ventas.</p>
          <ol className="ag-steps is-compact">
            {COMO.map((s) => (
              <li key={s.n}>
                <span className="ag-step-n">{s.n}</span>
                <h3>{s.titulo}</h3>
                <p>{s.cuerpo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Desde />
      <Ofertas />
    </Shell>
  );
}
