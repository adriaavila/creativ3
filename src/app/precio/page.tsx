import type { Metadata } from "next";
import CostoMeta from "@/components/pen/variants/CostoMeta";
import PayoffSentence from "@/components/pen/variants/PayoffSentence";
import PlanLadder from "@/components/pen/variants/PlanLadder";
import SiteShell from "@/components/pen/site/SiteShell";
import { BILL, COST_FAQS, KOMMO, OTHERS, registerFor, talkFor } from "@/lib/pen-variants";
import { FROM_PRICE } from "@/lib/plans";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";

// /precio: la página del precio, con la calculadora. Nació como la variante «La
// cuenta» de /prototipos (copia las páginas de precio de Zernio): el titular es la
// búsqueda, la respuesta va en la primera línea y todo lo que se paga queda a la
// vista. Desde el 9 de diciembre de 2026 es parte del sitio de producto.

const V = "cuanto-cuesta" as const;

export const metadata: Metadata = {
  title: { absolute: "¿Cuánto cuesta un agente de IA para WhatsApp? · allok" },
  description: `En allok, desde US$${FROM_PRICE} al mes: Esencial US$49, Completo US$99 con hasta 3 personas, Equipo US$199 con hasta 8. Sin contrato, 2 meses gratis pagando el año. Haz la cuenta con tu negocio.`,
  alternates: { canonical: "/precio" },
};

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(COST_FAQS.map((f) => ({ q: f.q, a: f.a })))) }} />

      <section className="pen-hero is-product is-answer" data-pen-pad data-pen-column aria-labelledby="pen-title" data-noche>
        <h1 id="pen-title" className="pen-display">
          ¿Cuánto cuesta un agente de IA para <em>WhatsApp?</em>
        </h1>
        <div className="pen-answer">
          <p className="pen-answer-price">
            <span data-pen="start">Desde US${FROM_PRICE} al mes.</span>
          </p>
          <p className="pen-answer-note">
            Tres planes que contratas tú y proyectos a medida desde US$500. US$99 con hasta 3 personas y la configuración gratis; US$199 para
            un equipo de hasta 8. Sin contrato, y los primeros 7 días son gratis, sin tarjeta.
          </p>
          <div className="pen-cta-row">
            <a className="pen-btn is-big" href={registerFor(V)}>
              Empieza gratis, sin tarjeta
            </a>
            <a className="pen-link" href="#planes">
              Mira los cuatro planes
            </a>
          </div>
        </div>
      </section>

      <section className="pen-section" id="planes" aria-labelledby="pen-plans-title">
        <header className="pen-head">
          <h2 id="pen-plans-title" className="pen-h2">
            Paga por tu equipo, no por cada <em>persona.</em>
          </h2>
        </header>
        <PlanLadder variant={V} />
      </section>

      <section className="pen-section" id="cuenta" aria-labelledby="pen-payoff-title">
        <header className="pen-head">
          <h2 id="pen-payoff-title" className="pen-h2">
            ¿Con cuántos clientes se <em>paga?</em>
          </h2>
        </header>
        <PayoffSentence />
      </section>

      <section className="pen-section" aria-labelledby="pen-bill-title">
        <header className="pen-head">
          <h2 id="pen-bill-title" className="pen-h2">
            Lo que pagas, y a <em>quién.</em>
          </h2>
        </header>
        <dl className="pen-ledger">
          {BILL.map((b) => (
            <div key={b.item}>
              <dt>{b.item}</dt>
              <dd className="pen-ledger-note">{b.note}</dd>
              <dd className="pen-ledger-price">{b.price}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pen-section" id="mensajes" aria-labelledby="pen-meta-title">
        <header className="pen-head">
          <h2 id="pen-meta-title" className="pen-h2">
            Lo que Meta te cobraría aparte.
          </h2>
          <p className="pen-sub">
            Las primeras 1.000 respuestas de cada mes son gratis por número. Desde la 1.001 Meta las cobra, y si tu cuenta de Meta no tiene un
            método de pago, deja de entregarlas. Lo que llega desde un anuncio de clic a WhatsApp no paga mensajes mientras dura su ventana
            gratis, que puede llegar a 7 días.
          </p>
        </header>
        <CostoMeta />
      </section>

      <section className="pen-section" aria-labelledby="pen-others-title">
        <header className="pen-head">
          <h2 id="pen-others-title" className="pen-h2">
            Lo que cuesta resolverlo de otra <em>manera.</em>
          </h2>
        </header>
        <ul className="pen-others">
          {OTHERS.map((o) => (
            <li key={o.how}>
              <p className="pen-label">{o.how}</p>
              <p className="pen-before is-small">
                <span data-pen="strike">{o.cost}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="pen-sources is-inline">
          Kommo:{" "}
          <a href={KOMMO.sources[0].href} target="_blank" rel="noopener noreferrer">
            planes publicados en español
          </a>
          , consultados el 8 de diciembre de 2026.
        </p>
      </section>

      <section className="pen-section" id="preguntas" aria-labelledby="pen-faq-title">
        <header className="pen-head">
          <h2 id="pen-faq-title" className="pen-h2">
            Lo que todos <em>preguntan.</em>
          </h2>
        </header>
        <dl className="pen-faq">
          {COST_FAQS.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pen-end" aria-labelledby="pen-end-title">
        <h2 id="pen-end-title" className="pen-h2 is-big">
          La primera semana va por mi <em>cuenta.</em>
        </h2>
        <a className="pen-btn is-big" data-pen="loop" href={registerFor(V)}>
          Empieza gratis, sin tarjeta
        </a>
        <a className="pen-link" href={talkFor(V)} target="_blank" rel="noopener noreferrer">
          O pregúntame por WhatsApp
        </a>
      </section>
    </SiteShell>
  );
}
