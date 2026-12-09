import type { Metadata } from "next";
import PenDemo from "@/components/pen/PenDemo";
import KommoReceipt from "@/components/pen/variants/KommoReceipt";
import SiteShell from "@/components/pen/site/SiteShell";
import { COMPLAINTS, KOMMO, STAY, SWITCH, registerFor, talkFor } from "@/lib/pen-variants";

// /alternativa-a/kommo: la variante «La factura» de /prototipos, la que Adrián
// eligió el 9 de diciembre de 2026. Copia la página «Twilio alternative» de Zernio:
// le habla a quien ya le paga a Kommo, pone las dos cuentas lado a lado, dice
// cuándo quedarse con Kommo y propone cambiarse de a poco. Reemplaza la tabla
// genérica de [competidor] solo para Kommo.

const V = "alternativa-a-kommo" as const;

export const metadata: Metadata = {
  title: { absolute: "Alternativa a Kommo para WhatsApp, mes a mes y sin pagar por usuario · allok" },
  description:
    "allok frente a Kommo: un agente de IA para tu WhatsApp por US$99 al mes con hasta 3 personas de tu equipo, mes a mes, con la configuración gratis.",
  alternates: { canonical: "/alternativa-a/kommo" },
};

export default function Page() {
  return (
    <SiteShell>
      <section className="pen-hero is-product is-split" data-pen-pad aria-labelledby="pen-title">
        <div className="pen-hero-top">
          <p className="pen-label">Alternativa a Kommo</p>
          <h1 id="pen-title" className="pen-display" data-pen="start">
            Tu WhatsApp con IA, sin pagar por cada <em>persona.</em>
          </h1>
        </div>
        <KommoReceipt />
        <div className="pen-hero-rest">
          <p className="pen-lead">
            Kommo cobra por usuario y por seis meses adelantados. allok cuesta US$99 al mes con hasta 3 personas de tu equipo, y la
            configuración la hago yo, gratis.
          </p>
          <div className="pen-cta-row">
            <a className="pen-btn is-big" href={registerFor(V)}>
              Empieza gratis, sin tarjeta
            </a>
            <a className="pen-link" href="#cambiate">
              Cómo cambiarte sin apagar nada
            </a>
          </div>
        </div>
      </section>

      <p className="pen-sources">
        Planes que Kommo publica en español, consultados el 8 de diciembre de 2026:{" "}
        {KOMMO.sources.map((s, i) => (
          <span key={s.href}>
            {i > 0 ? " · " : ""}
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </span>
        ))}
        .
      </p>

      <section className="pen-section" data-pen-column aria-labelledby="pen-said-title">
        <header className="pen-head">
          <p className="pen-label">Lo que dicen sus propios usuarios</p>
          <h2 id="pen-said-title" className="pen-h2">
            Por qué la gente busca otra <em>cosa.</em>
          </h2>
        </header>
        <ol className="pen-said">
          {COMPLAINTS.map((c) => (
            <li key={c.said}>
              <p className="pen-before is-small">
                <span data-pen="strike">{c.said}</span>
              </p>
              <p className="pen-said-answer">{c.answer}</p>
            </li>
          ))}
        </ol>
        <p className="pen-sources is-inline">
          <a href={KOMMO.reviews.href} target="_blank" rel="noopener noreferrer">
            {KOMMO.reviews.label}
          </a>
          , traducidas del inglés.
        </p>
      </section>

      <section className="pen-section" id="cambiate" aria-labelledby="pen-switch-title">
        <header className="pen-head">
          <p className="pen-label">Cámbiate de a poco</p>
          <h2 id="pen-switch-title" className="pen-h2">
            Prueba primero. Kommo sigue <em>andando.</em>
          </h2>
        </header>
        <ol className="pen-switch">
          {SWITCH.map((s) => (
            <li key={s.title}>
              <p className="pen-label">{s.when}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <PenDemo campaign={V} registerHref={registerFor(V)} />
      </section>

      <section className="pen-section" aria-labelledby="pen-stay-title">
        <header className="pen-head">
          <p className="pen-label">Dicho de frente</p>
          <h2 id="pen-stay-title" className="pen-h2">
            Quédate con Kommo <em>si…</em>
          </h2>
        </header>
        <ul className="pen-stay">
          {STAY.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="pen-end" aria-labelledby="pen-end-title">
        <p className="pen-label">Hasta 3 personas, un precio</p>
        <h2 id="pen-end-title" className="pen-h2 is-big">
          Deja de pagar por cada <em>persona.</em>
        </h2>
        <a className="pen-btn is-big" data-pen="loop" href={registerFor(V)}>
          Empieza gratis, sin tarjeta
        </a>
        <a className="pen-link" href={talkFor(V)} target="_blank" rel="noopener noreferrer">
          O escríbeme por WhatsApp
        </a>
      </section>
    </SiteShell>
  );
}
