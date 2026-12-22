import Link from "next/link";
import { pide } from "@/lib/buenas-manos-cliente";
import { NOTAS, type Nota as TNota } from "@/lib/cuaderno";
import { ruta, type Idioma } from "@/lib/idioma";
import { SITE_URL, jsonLdHtml } from "@/lib/seo";
import Compartir from "../Compartir";
import Marco from "../Marco";
import "../cuaderno.css";

const T = {
  es: { contesta: "Contestarme", sobre: (s: string) => `Leí «${s}» y pienso que `, sigue: "Siguiente nota" },
  en: { contesta: "Write me back", sobre: (s: string) => `I read “${s}” and I think ` , sigue: "Next note" },
};

/** Una nota: lo que se cree, tachado; lo que se aprendió, subrayado; y el porqué. */
export default function Nota({ idioma, nota }: { idioma: Idioma; nota: TNota }) {
  const t = T[idioma];
  const [cree, titulo] = [nota.cree[idioma], nota.titulo[idioma]];
  const sigue = NOTAS[(NOTAS.indexOf(nota) + 1) % NOTAS.length]!;
  const url = `${SITE_URL}${ruta("cuaderno", idioma, nota.slug)}`;
  const datos = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: titulo,
    description: nota.cuerpo[idioma][0],
    inLanguage: idioma,
    mainEntityOfPage: url,
    author: { "@id": `${SITE_URL}/#adrian` },
    publisher: { "@id": `${SITE_URL}/#allok` },
  };
  return (
    <Marco idioma={idioma} pagina="cuaderno" slug={nota.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(datos) }} />
      <article>
        <header className="bm-abre cua-abre">
          <p>
            <s>{cree}</s>
          </p>
          <h1 className="bm-h1">
            <span>{titulo}</span>
          </h1>
        </header>
        <div className="cua-texto" data-claro>
          {nota.cuerpo[idioma].map((p) => (
            <p key={p}>{p}</p>
          ))}
          {nota.sale ? (
            <Link className="bm-enlace" href={ruta(nota.sale.pagina, idioma, nota.sale.slug)}>
              {nota.sale.texto[idioma]}
            </Link>
          ) : null}
          <div className="cua-manda">
            <a className="bm-btn" href={pide(t.sobre(titulo), idioma)} target="_blank" rel="noopener noreferrer">
              {t.contesta}
            </a>
            <Compartir url={url} texto={titulo} idioma={idioma} />
          </div>
        </div>
      </article>
      <section className="bm-sigue" aria-label={t.sigue}>
        <Link className="bm-otra" href={ruta("cuaderno", idioma, sigue.slug)}>
          <span>{t.sigue}</span>
          <b>{sigue.titulo[idioma]}</b>
        </Link>
      </section>
    </Marco>
  );
}
