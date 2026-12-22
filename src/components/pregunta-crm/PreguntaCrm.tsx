import { PREGUNTA_CRM, type PreguntaCrmLocale } from "@/lib/pregunta-crm";
import "./pregunta-crm.css";

/**
 * «Pregúntale a tu CRM»: el texto y el ejemplo del «Pregúntale a allok» de
 * Inicio en el CRM. Pieza independiente (su propio CSS, prefijo `pc-`) para
 * que la usen /producto y la portada: la página pone la `<section>`, el id y
 * el espacio alrededor; esto pone el contenido.
 *
 * Toma el acento de `--acento` si la página lo define (la portada nueva) y si
 * no, el azul de allok. `tone="dark"` es para fondos oscuros.
 */
type Props = {
  locale?: PreguntaCrmLocale;
  /** El rótulo de arriba. Sin él no hay rótulo: la página de producto no los usa. */
  kicker?: string;
  /** Un título propio, en texto llano, en vez del de lib/pregunta-crm.ts. */
  title?: string;
  /** El id del título, para el `aria-labelledby` de la sección que lo envuelve. */
  headingId?: string;
  tone?: "light" | "dark";
};

export default function PreguntaCrm({ locale = "es", kicker, title, headingId = "pc-titulo", tone = "light" }: Props) {
  const t = PREGUNTA_CRM[locale];
  const b = t.box;
  const [lead, ...rest] = b.answer;
  return (
    <div className="pc" data-tone={tone}>
      <div className="pc-text">
        {kicker ? <p className="pc-kicker">{kicker}</p> : null}
        <h2 id={headingId} className="pc-title">
          {title ?? (
            <>
              {t.title[0]}
              <em>{t.title[1]}</em>
              {t.title[2]}
            </>
          )}
        </h2>
        <p className="pc-sub">{t.sub}</p>
        <ul className="pc-points">
          {t.points.map((p) => (
            <li key={p.title}>
              <Check />
              <span>
                <strong>{p.title}</strong>
                {p.body}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pc-box" aria-hidden="true">
        <div className="pc-top">
          <span className="pc-spark">
            <Glyph d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
          </span>
          <strong>{b.title}</strong>
          <span className="pc-example">{t.example}</span>
        </div>
        <p className="pc-input">
          <span>{b.placeholder}</span>
          <span className="pc-send">
            <Glyph d="M5 12h14M13 6l6 6-6 6" />
          </span>
        </p>
        <p className="pc-chips">
          {b.chips.map((c) => (
            <span key={c} className={c === b.question ? "is-on" : undefined}>
              {c}
            </span>
          ))}
        </p>
        <div className="pc-answer">
          <p className="pc-lead">{lead}</p>
          <ol>
            {rest.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
          <p className="pc-meta">
            <span className="pc-dot" /> {b.meta}
          </p>
        </div>
      </div>
    </div>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg className="pc-glyph" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Check() {
  return (
    <svg className="pc-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.4l2.7 2.6 5.7-6" />
    </svg>
  );
}
