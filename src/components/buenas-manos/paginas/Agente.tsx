import Link from "next/link";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import {
  ALLOK_INCLUDES,
  COMPARISONS,
  COMPETITOR_PRICES_CHECKED,
  OUTCOME,
  VERTICALS,
  priceLine,
  seoCta,
  seoPath,
  type ComparisonPage,
  type SeoPage,
  type VerticalPage,
} from "@/lib/seo-pages";
import Marco from "../Marco";
import "../agente.css";

/**
 * Las páginas a las que se llega buscando el agente: una por tipo de negocio (/whatsapp-para) y una por
 * alternativa (/alternativa-a). Se cuentan con el molde de las historias. Van solo en español, como el
 * producto; el otro idioma de la cabecera lleva a Productos.
 */
function Cta() {
  const cta = seoCta();
  return (
    <p className="ag-cta">
      <a className="bm-btn" href={cta.href}>
        {cta.label}
      </a>
      <Link className="bm-enlace" href="/crm#planes">
        Ver los precios
      </Link>
    </p>
  );
}

/** La lista de las páginas por negocio y por alternativa. `menos`: la página en la que ya se está. */
export function Otras({ titulo, menos }: { titulo: string; menos?: string }) {
  const paginas = [
    ...VERTICALS.map((p) => ({ p, nombre: p.sector, dice: p.questions[0]!, tipo: "Negocio" })),
    ...COMPARISONS.map((p) => ({ p, nombre: `allok o ${p.competitor}`, dice: "Precios y diferencias, lado a lado", tipo: "Comparación" })),
  ].filter((h) => h.p.slug !== menos);
  return (
    <nav className="bm-otras" data-claro aria-labelledby="ag-otras">
      <h2 id="ag-otras" className="bm-h2">
        {titulo}
      </h2>
      <ul>
        {paginas.map((h) => (
          <li key={h.p.slug}>
            <Link href={seoPath(h.p)}>
              <b>{h.nombre}</b>
              <span>{h.dice}</span>
              <span>{h.tipo}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Lo que cierra las dos: el precio, las preguntas y las páginas hermanas. */
function Final({ page }: { page: SeoPage }) {
  const cta = seoCta();
  return (
    <>
      <section className="bm-quedo" data-azul aria-labelledby="ag-precio">
        <h2 id="ag-precio">Lo que cuesta</h2>
        <p>{priceLine()}</p>
        <div>
          <a className="bm-enlace" href={cta.href}>
            {cta.label}
          </a>
          <Link className="bm-enlace" href="/crm#planes">
            Los cuatro planes
          </Link>
        </div>
      </section>
      <section className="bm-senales ag-preguntas" data-claro id="preguntas" aria-labelledby="ag-preguntas">
        <h2 id="ag-preguntas" className="bm-h2">
          Lo que todos preguntan.
        </h2>
        <div className="bm-preguntas">
          {page.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(page.faqs)) }} />
      </section>
      <Otras menos={page.slug} titulo="Otros negocios y comparaciones." />
    </>
  );
}

export function Sector({ page }: { page: VerticalPage }) {
  return (
    <Marco idioma="es" pagina="productos">
      <header className="bm-abre ag-abre">
        <div>
          <h1 className="bm-h1">{page.h1}</h1>
          <p>{page.lede}</p>
          <Cta />
        </div>
        <figure className="ag-chat">
          <figcaption>Conversación de ejemplo</figcaption>
          <ol>
            {page.example.map((m) => (
              <li key={m.text} data-de={m.from}>
                <span className="sr-only">{m.from === "allok" ? "allok: " : "Cliente: "}</span>
                {m.text}
              </li>
            ))}
          </ol>
        </figure>
      </header>
      <div className="bm-relato" data-claro>
        <section>
          <h2>Lo que te preguntan</h2>
          <ul>
            {page.questions.map((q) => (
              <li key={q}>«{q}»</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Lo que hace allok</h2>
          <ul className="ag-hace">
            {page.does.map((d) => (
              <li key={d.title}>
                <b>{d.title}</b>
                <span>{d.body}</span>
              </li>
            ))}
          </ul>
        </section>
        {[OUTCOME.chats, OUTCOME.money].map((o) => (
          <section key={o.title}>
            <h2>{o.title}</h2>
            <p className="ag-dice">{o.body}</p>
          </section>
        ))}
      </div>
      <Final page={page} />
    </Marco>
  );
}

export function Comparacion({ page }: { page: ComparisonPage }) {
  return (
    <Marco idioma="es" pagina="productos">
      <header className="bm-abre">
        <h1 className="bm-h1">{page.h1}</h1>
        <p className="ag-baja">{page.lede}</p>
        <Cta />
      </header>
      <div data-claro>
        <section className="bm-antes ag-tabla" aria-label={`allok y ${page.competitor}, lado a lado`}>
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Qué se compara</span>
                </th>
                <th scope="col">{page.competitor}</th>
                <th scope="col">allok</th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td data-quien={page.competitor}>{r.them}</td>
                  <td data-quien="allok">{r.allok}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ag-fuente">
            {COMPETITOR_PRICES_CHECKED}. Fuente:{" "}
            <a href={page.source.url} rel="nofollow noopener">
              {page.source.label}
            </a>
          </p>
        </section>
        <div className="bm-relato ag-relato">
          <section>
            <h2>Lo que trae allok</h2>
            <ul>
              {ALLOK_INCLUDES.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Cuándo te conviene {page.competitor}</h2>
            <ul>
              {page.pickThem.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <Final page={page} />
    </Marco>
  );
}
