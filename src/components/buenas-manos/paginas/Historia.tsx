import Image from "next/image";
import Link from "next/link";
import { pide } from "@/lib/buenas-manos-cliente";
import { HISTORIAS_EN_ORDEN, casoLiveLinks, casoProjects, type CaseImage, type Caso } from "@/lib/casos";
import { historia } from "@/lib/casos.en";
import { ruta, type Idioma } from "@/lib/idioma";
import { SITE_URL, jsonLdHtml } from "@/lib/seo";
import Marco from "../Marco";

const T = {
  es: { estaba: "Cómo estaba", adentro: "Lo que vi adentro", construi: "Lo que construí", quedo: "Cómo quedó", hecho: (s: string) => `Hecho con ${s}.`, abrir: "Abrir", seguir: "Seguir", lei: (c: string) => `Leí la historia de ${c} y nos pasa algo parecido: `, parecido: "Nos pasa algo parecido", siguiente: "Siguiente historia" },
  en: { estaba: "How it was", adentro: "What I saw inside", construi: "What I built", quedo: "How it turned out", hecho: (s: string) => `Made with ${s}.`, abrir: "Open", seguir: "Keep going", lei: (c: string) => `I read ${c}'s story and something similar happens to us: `, parecido: "Something similar happens to us", siguiente: "Next story" },
};

function Foto({ i, primera = false }: { i: CaseImage; primera?: boolean }) {
  return (
    <figure className="bm-foto" data-tipo={i.kind}>
      <div>
        <Image src={i.src} alt={i.alt} fill sizes={primera ? "(max-width: 1560px) 92vw, 1416px" : "(max-width: 760px) 80vw, 620px"} priority={primera} />
      </div>
      <figcaption>{i.label}</figcaption>
    </figure>
  );
}

/** Una historia: qué se trababa, qué se vio adentro, qué se construyó y cómo quedó. Los datos salen de `casos.ts`. */
export default function Historia({ idioma, base }: { idioma: Idioma; base: Caso }) {
  const t = T[idioma];
  const caso = historia(base, idioma);
  const vivo = casoLiveLinks(base);
  const hecho = [...new Set(casoProjects(base).flatMap((p) => p.stack))].filter((s) => s !== "Case study");
  const sigue = historia(HISTORIAS_EN_ORDEN[(HISTORIAS_EN_ORDEN.indexOf(base) + 1) % HISTORIAS_EN_ORDEN.length]!, idioma);
  const datos = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${caso.client}: ${caso.headline}`,
    description: caso.outcome,
    image: `${SITE_URL}${caso.cover.src}`,
    inLanguage: idioma,
    mainEntityOfPage: `${SITE_URL}${ruta("historias", idioma, caso.slug)}`,
    author: { "@id": `${SITE_URL}/#adrian` },
    publisher: { "@id": `${SITE_URL}/#allok` },
  };
  return (
    <Marco idioma={idioma} pagina="historias" slug={caso.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(datos) }} />
      <section className="bm-abre bm-abre-caso" aria-labelledby="bm-caso-t">
        <h1 id="bm-caso-t" className="bm-h1">
          {caso.voz}
        </h1>
        <p>
          <b>{caso.client}</b> {caso.sector}
        </p>
      </section>
      <div className="bm-portada" data-claro>
        <Foto i={caso.cover} primera />
      </div>
      <article className="bm-relato" data-claro>
        <section>
          <h2>{t.estaba}</h2>
          <p>{caso.problem}</p>
        </section>
        {caso.adentro ? (
          <section>
            <h2>{t.adentro}</h2>
            <p>{caso.adentro}</p>
          </section>
        ) : null}
        <section>
          <h2>{t.construi}</h2>
          <ul>
            {caso.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      </article>
      {caso.gallery.length ? (
        <div className="bm-galeria" data-claro>
          {caso.gallery.map((g) => (
            <Foto key={g.src} i={g} />
          ))}
        </div>
      ) : null}
      <section className="bm-quedo" data-azul aria-labelledby="bm-quedo-t">
        <h2 id="bm-quedo-t">{t.quedo}</h2>
        <p>{caso.outcome}</p>
        <div>
          <span>{t.hecho(new Intl.ListFormat(idioma).format(hecho))}</span>
          {vivo.map((l) => (
            <a key={l.url} className="bm-enlace" href={l.url} target="_blank" rel="noopener noreferrer">
              {t.abrir} {l.name}
            </a>
          ))}
        </div>
      </section>
      <section className="bm-sigue" aria-label={t.seguir}>
        <a className="bm-btn" href={pide(t.lei(caso.client), idioma)} target="_blank" rel="noopener noreferrer">
          {t.parecido}
        </a>
        <Link className="bm-otra" href={ruta("historias", idioma, sigue.slug)}>
          <span>{t.siguiente}: {sigue.client}</span>
          <b>{sigue.voz}</b>
        </Link>
      </section>
    </Marco>
  );
}
