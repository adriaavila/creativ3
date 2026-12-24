import Link from "next/link";
import { fde, preguntas, waMedida } from "@/lib/agencia-web.en";
import { ruta, type Idioma } from "@/lib/idioma";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import Marco from "../Marco";

/** «Cómo trabajo»: la página que posiciona a allok como forward deployed engineer (22 de diciembre de 2026). */
const T = {
  es: { boton: "Cuéntame tu operación", cambia: "Qué cambia cuando se construye adentro.", siempre: "Un proveedor de siempre", adentro: "Un ingeniero adentro", pasos: "De tu problema a tu equipo, sin levantar el lápiz.", empezo: "Así empezó", origen: "Trabajé tres años dentro de una constructora midiendo compras, costos y obras. El software vino después.", leer: "Leer la historia de SAMER", cuando: "Cuándo tiene sentido." },
  en: { boton: "Tell me about your operation", cambia: "What changes when it's built from the inside.", siempre: "The usual vendor", adentro: "An engineer inside", pasos: "From your problem to your team, never lifting the pen.", empezo: "How it began", origen: "I worked for three years inside a construction company, measuring purchases, costs and sites. The software came later.", leer: "Read SAMER's story", cuando: "When it makes sense." },
};

export default function ComoTrabajo({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  const f = fde(idioma);
  const primeras = preguntas(idioma).slice(0, 4);
  return (
    <Marco idioma={idioma} pagina="comoTrabajo" manos>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(primeras.map((p) => ({ q: p.q, a: p.a })))) }} />
      <section className="bm-abre" aria-labelledby="bm-fde-t">
        <h1 id="bm-fde-t" className="bm-h1">
          {f.titulo}
        </h1>
        <div className="bm-abre-dos">
          <p>{f.bajada}</p>
          <a className="bm-btn" href={waMedida(idioma)} target="_blank" rel="noopener noreferrer">
            {t.boton}
          </a>
        </div>
      </section>

      <section className="bm-antes" data-claro aria-labelledby="bm-antes-t">
        <h2 id="bm-antes-t" className="bm-h2">
          {t.cambia}
        </h2>
        <table>
          <thead>
            <tr>
              <th scope="col">{t.siempre}</th>
              <th scope="col">{t.adentro}</th>
            </tr>
          </thead>
          <tbody>
            {f.antes.map(([a, b]) => (
              <tr key={b}>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bm-pasos" aria-labelledby="bm-pasos-t">
        <h2 id="bm-pasos-t" className="bm-h2">
          {t.pasos}
        </h2>
        {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG propio: no hay nada que optimizar */}
        <img src="/hero/manos/lapiz.svg" alt="" width={2765} height={410} loading="lazy" />
        <ol>
          {f.pasos.map((p) => (
            <li key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.cuerpo}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bm-contrato" data-claro aria-labelledby="bm-contrato-t">
        <h2 id="bm-contrato-t" className="bm-h2">
          {f.contrato.titulo}
        </h2>
        <ol>
          {f.contrato.pasos.map((p) => (
            <li key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>
                <strong>{p.precio}</strong>
              </p>
              <p>{p.cuerpo}</p>
            </li>
          ))}
        </ol>
        <div>
          <a className="bm-btn" href={waMedida(idioma)} target="_blank" rel="noopener noreferrer">
            {t.boton}
          </a>
        </div>
      </section>

      <section className="bm-quedo" data-azul aria-labelledby="bm-origen-t">
        <h2 id="bm-origen-t">{t.empezo}</h2>
        <p>{t.origen}</p>
        <div>
          <Link className="bm-enlace" href={ruta("historias", idioma, "samer")}>
            {t.leer}
          </Link>
        </div>
      </section>

      <section className="bm-senales" data-claro aria-labelledby="bm-sen-t">
        <h2 id="bm-sen-t" className="bm-h2">
          {t.cuando}
        </h2>
        <ul>
          {f.senales.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="bm-preguntas">
          {primeras.map((p) => (
            <details key={p.q}>
              <summary>{p.q}</summary>
              <p>{p.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Marco>
  );
}
