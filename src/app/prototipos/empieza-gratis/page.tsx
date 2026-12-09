import type { Metadata } from "next";
import PenDemo from "@/components/pen/PenDemo";
import VariantShell from "@/components/pen/variants/VariantShell";
import { ALLOK_PRICE, INCLUDED, TIMELINE, registerFor, talkFor } from "@/lib/pen-variants";

// Variante 2, «Empieza gratis». Copia la regla con la que Zernio vende sin
// equipo de ventas: gratis para empezar, sin tarjeta, sin llamada, y algo que
// funciona en el primer minuto (ellos dan la llave de su API; aquí, el agente
// armado con tu web). El campo es la portada. Es la página para quien busca
// «agente de IA para WhatsApp».

const V = "empieza-gratis" as const;

export const metadata: Metadata = {
  title: { absolute: "Agente de IA para WhatsApp: pruébalo gratis con tu web · allok" },
  description:
    "Pega la web de tu negocio y en unos 30 segundos hablas con tu agente de IA para WhatsApp. Gratis, sin cuenta y sin llamada de ventas. Después, 7 días gratis con tu número.",
  robots: { index: false, follow: false },
};

export default function Page() {
  const last = TIMELINE.length - 1;
  return (
    <VariantShell variant={V}>
      <section className="pen-hero is-product is-field" id="arriba" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <ul className="pen-offer-line is-top" aria-label="Cómo se empieza">
          <li>Gratis</li>
          <li>Sin tarjeta</li>
          <li>Sin llamada de ventas</li>
        </ul>
        <h1 id="pen-title" className="pen-display" data-pen="start">
          Pega tu web. Conoce a tu <em>agente.</em>
        </h1>
        <PenDemo size="hero" campaign={V} registerHref={registerFor(V)} />
      </section>

      <section className="pen-section" id="precio" aria-labelledby="pen-price-title">
        <header className="pen-head">
          <p className="pen-label">Precio publicado</p>
          <h2 id="pen-price-title" className="pen-h2">
            Gratis hasta que te <em>convenza.</em>
          </h2>
        </header>
        <div className="pen-timeline">
          <div className="pen-timeline-track" data-pen="rule" aria-hidden="true" />
          <ol>
            {TIMELINE.map((t, i) => (
              <li key={t.when} className={i === last ? "is-paid" : undefined}>
                <p className="pen-label">{t.when}</p>
                <p className="pen-timeline-price">{i === last ? <span data-pen="underline">{t.price}</span> : t.price}</p>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pen-section" aria-labelledby="pen-included-title">
        <header className="pen-head">
          <p className="pen-label">Lo que incluyen los US${ALLOK_PRICE}</p>
          <h2 id="pen-included-title" className="pen-h2">
            Un precio. Todo <em>adentro.</em>
          </h2>
        </header>
        <ul className="pen-inside">
          {INCLUDED.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="pen-inside-note">Sin cobro por persona ni por respuesta. Sin contrato.</p>
      </section>

      <section className="pen-section" aria-labelledby="pen-nocall-title">
        <header className="pen-head">
          <p className="pen-label">Sin llamada de ventas</p>
          <h2 id="pen-nocall-title" className="pen-h2">
            No tienes que hablar con nadie para <em>empezar.</em>
          </h2>
        </header>
        <p className="pen-early">
          El precio está aquí arriba y el agente lo pruebas solo. Si igual prefieres conversarlo, mi WhatsApp es directo y
          te contesto yo.
        </p>
        <p className="pen-sign">
          <a href={talkFor(V)} target="_blank" rel="noopener noreferrer">
            Adrián Ávila
          </a>
        </p>
      </section>

      <section className="pen-end" aria-labelledby="pen-end-title">
        <p className="pen-label">Siete días, por mi cuenta</p>
        <h2 id="pen-end-title" className="pen-h2 is-big">
          Tu agente está a una web de <em>distancia.</em>
        </h2>
        <a className="pen-btn is-big" data-pen="loop" href={registerFor(V)}>
          Empieza gratis, sin tarjeta
        </a>
        <a className="pen-link" href="#arriba">
          O ármalo aquí arriba con tu web
        </a>
        <p className="pen-meter pen-label">
          Una sola línea, del titular a este botón · <span data-pen-meter>0.0 m</span> de tinta
        </p>
      </section>
    </VariantShell>
  );
}
