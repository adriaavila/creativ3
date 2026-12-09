import { MarkSvg } from "@/components/ak/Brand";
import { HUB, SITE_HUMAN, SITE_REGISTER } from "@/lib/pen-site";
import Mk from "./Mk";

// Las líneas van del centro al borde de cada nodo, en un lienzo de 400 × 420
// que cubre la columna del medio y los dos huecos: tres filas a cada lado.
const ROWS = [70, 210, 350] as const;

/**
 * «For however you make bugs», en allok: el agente en el centro y lo que ya
 * usas alrededor, unido con líneas finas. Debajo, las dos formas de empezar,
 * como el «Bring your own agents / Or put ours to work» de Sentry.
 */
export default function Hub() {
  const left = HUB.nodes.slice(0, 3);
  const right = HUB.nodes.slice(3);
  return (
    <>
      <div className="site-hub">
        <ul className="site-hub-side is-left">
          {left.map((n) => (
            <li key={n.id} className="site-node">
              <span className="site-node-label">{n.label}</span>
              <span className="site-node-note">{n.note}</span>
            </li>
          ))}
        </ul>
        <div className="site-hub-mid">
          <svg className="site-hub-lines" viewBox="0 0 400 420" preserveAspectRatio="none" aria-hidden="true">
            {ROWS.map((y) => (
              <g key={y}>
                <path d={`M200 210 C 110 210, 90 ${y}, 0 ${y}`} />
                <path d={`M200 210 C 290 210, 310 ${y}, 400 ${y}`} />
              </g>
            ))}
          </svg>
          <div className="site-hub-core">
            <MarkSvg className="site-hub-mark" />
            <span>allok</span>
          </div>
        </div>
        <ul className="site-hub-side is-right">
          {right.map((n) => (
            <li key={n.id} className="site-node">
              <span className="site-node-label">{n.label}</span>
              <span className="site-node-note">{n.note}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="site-ways">
        {HUB.ways.map((w) => (
          <article key={w.id} id={w.id === "a-medida" ? "a-medida" : undefined} className="site-way">
            <h3>{w.title}</h3>
            <p className={w.id === "a-medida" ? "site-way-price is-words" : "site-way-price"}>{w.price}</p>
            <p className="site-way-body">{w.body}</p>
            {w.id === "a-medida" ? (
              <a className="pen-link" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
                {w.cta}
              </a>
            ) : (
              <a className="pen-btn" href={SITE_REGISTER}>
                {w.cta}
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export function HubTitle() {
  return (
    <>
      <Mk m={HUB.title} />{" "}
      <em>
        <Mk m={HUB.titleEm} />
      </em>
    </>
  );
}
