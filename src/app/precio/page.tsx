import type { Metadata } from "next";
import PayoffSentence from "@/components/pen/variants/PayoffSentence";
import SiteShell from "@/components/pen/site/SiteShell";
import { ALLOK_PRICE, BILL, COST_FAQS, KOMMO, OTHERS, registerFor, talkFor } from "@/lib/pen-variants";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";

// /precio: la página del precio, con la calculadora. Nació como la variante «La
// cuenta» de /prototipos (copia las páginas de precio de Zernio): el titular es la
// búsqueda, la respuesta va en la primera línea y todo lo que se paga queda a la
// vista. Desde el 9 de diciembre de 2026 es parte del sitio de producto.

const V = "cuanto-cuesta" as const;

export const metadata: Metadata = {
  title: { absolute: "¿Cuánto cuesta un agente de IA para WhatsApp? · allok" },
  description: `En allok, US$${ALLOK_PRICE} al mes con hasta 3 personas de tu equipo. Configuración gratis, sin cobro por respuesta y sin contrato. Haz la cuenta con tu negocio.`,
  alternates: { canonical: "/precio" },
};

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(COST_FAQS.map((f) => ({ q: f.q, a: f.a })))) }} />

      <section className="pen-hero is-product is-answer" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <p className="pen-label">Precio de un agente de IA para WhatsApp</p>
        <h1 id="pen-title" className="pen-display" data-pen="start">
          ¿Cuánto cuesta un agente de IA para <em>WhatsApp?</em>
        </h1>
        <div className="pen-answer">
          <p className="pen-answer-price">
            <span data-pen="underline">US${ALLOK_PRICE} al mes.</span>
          </p>
          <p className="pen-answer-note">
            Con hasta 3 personas de tu equipo. La configuración es gratis y no hay cobro por respuesta ni contrato. Los
            primeros 7 días son gratis, sin tarjeta.
          </p>
          <div className="pen-cta-row">
            <a className="pen-btn is-big" href={registerFor(V)}>
              Empieza gratis, sin tarjeta
            </a>
            <a className="pen-link" href="#cuenta">
              Haz la cuenta con tu negocio
            </a>
          </div>
        </div>
      </section>

      <section className="pen-section" id="cuenta" aria-labelledby="pen-payoff-title">
        <header className="pen-head">
          <p className="pen-label">Haz la cuenta</p>
          <h2 id="pen-payoff-title" className="pen-h2">
            ¿Con cuántos clientes se <em>paga?</em>
          </h2>
        </header>
        <PayoffSentence />
      </section>

      <section className="pen-section" aria-labelledby="pen-bill-title">
        <header className="pen-head">
          <p className="pen-label">Todo a la vista</p>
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

      <section className="pen-section" aria-labelledby="pen-others-title">
        <header className="pen-head">
          <p className="pen-label">Las otras formas</p>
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
          <p className="pen-label">Sobre el precio</p>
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
        <p className="pen-label">US${ALLOK_PRICE} al mes, después</p>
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
