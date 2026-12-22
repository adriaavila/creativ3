import type { Metadata } from "next";
import Link from "next/link";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import { penFonts } from "@/components/pen/fonts";
import { DESDE, FDE, PREGUNTAS, WA_MEDIDA } from "@/lib/agencia-web";
import { casoBySlug } from "@/lib/casos";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";
import "@/components/buenas-manos/historias.css";

// «Cómo trabajo»: la página que posiciona a allok como forward deployed engineer (22 de diciembre de 2026).
const TITULO = "Forward deployed engineer: un ingeniero dentro de tu operación · allok";
const DESCRIPCION = `Entro en tu operación, conecto los sistemas que ya usas y construyo el que falta: apps, experiencias y agentes de IA a medida, desde ${DESDE} con precio cerrado.`;

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/a-medida" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "/a-medida", siteName: "allok", type: "website", locale: "es" },
};

const PRIMERAS = PREGUNTAS.slice(0, 4);
const SAMER = casoBySlug("samer")!;

export default function ComoTrabajo() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(PRIMERAS.map((p) => ({ q: p.q, a: p.a })))) }} />
      <Cabecera activa="/a-medida" />
      <main>
        <section className="bm-abre" aria-labelledby="bm-fde-t">
          <h1 id="bm-fde-t" className="bm-h1">
            {FDE.titulo}
          </h1>
          <div className="bm-abre-dos">
            <p>{FDE.bajada}</p>
            <a className="bm-btn" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
              Cuéntame tu operación
            </a>
          </div>
        </section>

        <section className="bm-antes" data-claro aria-labelledby="bm-antes-t">
          <h2 id="bm-antes-t" className="bm-h2">
            Qué cambia cuando se construye adentro.
          </h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Un proveedor de siempre</th>
                <th scope="col">Un ingeniero adentro</th>
              </tr>
            </thead>
            <tbody>
              {FDE.antes.map(([a, b]) => (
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
            De tu problema a tu equipo, sin levantar el lápiz.
          </h2>
          {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG propio: no hay nada que optimizar */}
          <img src="/hero/manos/lapiz.svg" alt="" width={2765} height={410} loading="lazy" />
          <ol>
            {FDE.pasos.map((p) => (
              <li key={p.titulo}>
                <h3>{p.titulo}</h3>
                <p>{p.cuerpo}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bm-quedo" data-azul aria-labelledby="bm-origen-t">
          <h2 id="bm-origen-t">Así empezó</h2>
          <p>Trabajé tres años dentro de una constructora midiendo compras, costos y obras. El software vino después.</p>
          <div>
            <Link className="bm-enlace" href="/casos/samer">
              Leer la historia de {SAMER.client}
            </Link>
          </div>
        </section>

        <section className="bm-senales" data-claro aria-labelledby="bm-sen-t">
          <h2 id="bm-sen-t" className="bm-h2">
            Cuándo tiene sentido.
          </h2>
          <ul>
            {FDE.senales.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="bm-preguntas">
            {PRIMERAS.map((p) => (
              <details key={p.q}>
                <summary>{p.q}</summary>
                <p>{p.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Pie />
      <WhatsAppFijo />
    </div>
  );
}
