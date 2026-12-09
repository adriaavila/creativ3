import { FOOT, siteHref } from "@/lib/pen-site";

/** El pie del sitio, como el de Sentry: el mapa entero en tinta, quién lo hace y una línea para los agentes de IA. */
export default function SiteFoot({ home = false }: { home?: boolean }) {
  return (
    <footer className="site-foot" id="pie">
      <div className="site-foot-cols">
        {FOOT.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="site-foot-title">{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={siteHref(l.href, home)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-foot-base">
        <p>{FOOT.by}</p>
        <p className="site-foot-agents">
          {FOOT.agents.lead} <a href={FOOT.agents.href}>{FOOT.agents.label}</a>
        </p>
      </div>
    </footer>
  );
}
