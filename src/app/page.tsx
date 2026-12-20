import type { Metadata } from "next";
import { Desde, Estado, Ofertas, Shell, Tarjeta } from "@/components/agencia-web/parts";
import Manos from "@/components/vitrina/Manos";
import ManosTrazo from "@/components/vitrina/ManosTrazo";
import { RUTAS, CAPITULOS, COMO, CUENTA, DESDE, EMPRESA, OBRAS, PREGUNTAS, WA_MEDIDA, obra } from "@/lib/agencia-web";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/styles/allok/tokens.css";
import "@/styles/allok/allok.css";
import "@/styles/allok/site.css";
import "@/components/pen/site.css";

// La portada de allok.fun desde el 20 de diciembre de 2026: la agencia al frente. Adrián
// pidió la web enfocada en la agencia, con sus proyectos contando una historia, y los
// productos en su página; eligió lanzar la mezcla recomendada: las manos arriba, la
// historia como columna, el índice como prueba y cómo opera una empresa de una persona.
// El sitio del agente de WhatsApp que fue portada vive entero en /agente-whatsapp.

export const metadata: Metadata = {
  title: { absolute: "allok · Software y agentes de IA a medida, desde US$500" },
  description:
    "allok es una empresa de una persona y sus agentes de IA: webs, sistemas y agentes a medida para negocios, desde US$500 con precio cerrado.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "allok · Software y agentes de IA a medida, desde US$500",
    description: "Una persona, sus agentes de IA y tu software. Webs, sistemas y agentes a medida para negocios.",
    url: "/",
    siteName: "allok",
    type: "website",
    locale: "es",
  },
  twitter: { card: "summary_large_image" },
};

const LIENZO =
  "(function(w,h){var n=navigator,c=n.connection,m=n.deviceMemory,k=n.hardwareConcurrency;h.classList.add(w.WebGL2RenderingContext&&!(c&&c.saveData)&&!(m<=2&&k<=4)?'lienzo-3d':'lienzo-trazo')})(window,document.documentElement)";

export default function Home() {
  return (
    <Shell home dark>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(PREGUNTAS.map((p) => ({ q: p.q, a: p.a })))) }} />
      <section id="inicio" className="site-hero ag-ink-hero" aria-labelledby="ag-title">
        <script dangerouslySetInnerHTML={{ __html: LIENZO }} />
        <div className="site-hero-in">
          <h1 id="ag-title" className="site-display">
            Una persona, sus agentes de IA y <em>tu software.</em>
          </h1>
          <div className="site-hero-row">
            <p className="site-lead">
              allok es una empresa de una persona. Construyo webs, sistemas y agentes de IA a medida para negocios, desde {DESDE} con
              precio cerrado.
            </p>
            <div className="site-hero-ctas">
              <a className="pen-btn is-big site-btn-paper" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
                Cuéntame tu proyecto
              </a>
              <a className="site-ghost" href="#trabajo">
                Ver {CUENTA.piezas} proyectos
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
          <p className="site-hero-note">
            {CUENTA.piezas} proyectos · {CUENTA.enUso} en uso hoy
          </p>
        </div>
      </section>

      <div id="historia">
        {CAPITULOS.map((c, i) => (
          <section key={c.n} className={`ag-section ag-chapter ${c.obras.length === 0 ? "is-text" : ""}`} aria-labelledby={`cap-${c.n}`}>
            <header className="ag-chapter-head">
              <span className="ag-chapter-n" data-pen={i === 0 ? "start" : undefined}>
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
                  <a className="ag-card ag-card-agent" href={RUTAS.agente}>
                    <span className="ag-chat" aria-hidden="true">
                      <span className="ag-bubble is-in">Hola, ¿tienen turno el sábado?</span>
                      <span className="ag-bubble is-out">Sí, a las 10:00 o a las 12:30. ¿Cuál te anoto?</span>
                      <span className="ag-bubble is-in">10:00</span>
                      <span className="ag-bubble is-out">Listo, quedó agendado.</span>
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

      <section className="ag-section" aria-labelledby="empresa-title">
        <header className="ag-head">
          <p className="pen-label">AI-native</p>
          <h2 id="empresa-title" className="ag-h2">
            Cómo funciona una empresa <em data-pen="underline">de una persona.</em>
          </h2>
        </header>
        <ol className="ag-steps">
          {EMPRESA.map((s) => (
            <li key={s.n}>
              <span className="ag-step-n">{s.n}</span>
              <h3>{s.titulo}</h3>
              <p>{s.cuerpo}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ag-section" id="trabajo" aria-labelledby="indice-title">
        <header className="ag-head is-row">
          <h2 id="indice-title" className="ag-h2">
            Todo el <em>trabajo.</em>
          </h2>
          <p className="ag-muted">Con su estado real.</p>
        </header>
        <ol className="ag-index">
          {OBRAS.map((o, i) => {
            const href = o.casoHref ?? o.liveUrl;
            return (
              <li key={o.id}>
                <a href={href} {...(o.casoHref ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <span className="ag-index-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ag-index-name">{o.name}</span>
                  <span className="ag-index-tipo">{o.tipoEs}</span>
                  <span className="ag-index-line">{o.lineaEs}</span>
                  <Estado status={o.status} />
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="ag-section" aria-labelledby="como-title">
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

      <Desde />
      <Ofertas />

      <section className="ag-section" id="preguntas" aria-labelledby="preguntas-title">
        <header className="ag-head">
          <h2 id="preguntas-title" className="ag-h2">
            Preguntas.
          </h2>
        </header>
        <div className="ag-faq">
          {PREGUNTAS.map((p) => (
            <details key={p.q}>
              <summary>{p.q}</summary>
              <p>{p.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Shell>
  );
}
