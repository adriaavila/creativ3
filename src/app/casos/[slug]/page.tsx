import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import { penFonts } from "@/components/pen/fonts";
import { pide } from "@/lib/buenas-manos-cliente";
import { CASOS, HISTORIAS_EN_ORDEN, casoBySlug, casoLiveLinks, casoProjects, type CaseImage } from "@/lib/casos";
import { SITE_URL, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";
import "@/components/buenas-manos/historias.css";

export function generateStaticParams(): { slug: string }[] {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/casos/[slug]">): Promise<Metadata> {
  const caso = casoBySlug((await params).slug);
  if (!caso) return {};
  const title = `${caso.client}: ${caso.headline}`;
  const description = `${caso.sector}. ${caso.problem} ${caso.outcome}`;
  return {
    title,
    description,
    alternates: { canonical: `/casos/${caso.slug}` },
    openGraph: { title, description, url: `/casos/${caso.slug}`, type: "article", locale: "es", images: [caso.cover.src] },
  };
}

function Foto({ i, primera = false }: { i: CaseImage; primera?: boolean }) {
  return (
    <figure className="bm-foto" data-tipo={i.kind}>
      <div>
        <Image src={i.src} alt={i.alt} fill sizes={primera ? "(max-width: 1240px) 92vw, 1180px" : "(max-width: 760px) 80vw, 620px"} priority={primera} />
      </div>
      <figcaption>{i.label}</figcaption>
    </figure>
  );
}

/** Una historia: qué se trababa, qué se vio adentro, qué se construyó y cómo quedó. Los datos salen de `casos.ts`. */
export default async function Historia({ params }: PageProps<"/casos/[slug]">) {
  const caso = casoBySlug((await params).slug);
  if (!caso) notFound();

  const vivo = casoLiveLinks(caso);
  const hecho = [...new Set(casoProjects(caso).flatMap((p) => p.stack))].filter((s) => s !== "Case study");
  const sigue = HISTORIAS_EN_ORDEN[(HISTORIAS_EN_ORDEN.indexOf(caso) + 1) % HISTORIAS_EN_ORDEN.length]!;
  const datos = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${caso.client}: ${caso.headline}`,
    description: caso.outcome,
    image: `${SITE_URL}${caso.cover.src}`,
    inLanguage: "es",
    mainEntityOfPage: `${SITE_URL}/casos/${caso.slug}`,
    author: { "@id": `${SITE_URL}/#adrian` },
    publisher: { "@id": `${SITE_URL}/#allok` },
  };

  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(datos) }} />
      <Cabecera activa="/casos" />
      <main>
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
            <h2>Cómo estaba</h2>
            <p>{caso.problem}</p>
          </section>
          {caso.adentro ? (
            <section>
              <h2>Lo que vi adentro</h2>
              <p>{caso.adentro}</p>
            </section>
          ) : null}
          <section>
            <h2>Lo que construí</h2>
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
          <h2 id="bm-quedo-t">Cómo quedó</h2>
          <p>{caso.outcome}</p>
          <div>
            <span>Hecho con {new Intl.ListFormat("es").format(hecho)}.</span>
            {vivo.map((l) => (
              <a key={l.url} className="bm-enlace" href={l.url} target="_blank" rel="noopener noreferrer">
                Abrir {l.name}
              </a>
            ))}
          </div>
        </section>
        <section className="bm-sigue" aria-label="Seguir">
          <a className="bm-btn" href={pide(`Leí la historia de ${caso.client} y nos pasa algo parecido: `)} target="_blank" rel="noopener noreferrer">
            Nos pasa algo parecido
          </a>
          <Link className="bm-otra" href={`/casos/${sigue.slug}`}>
            <span>Siguiente historia: {sigue.client}</span>
            <b>{sigue.voz}</b>
          </Link>
        </section>
      </main>
      <Pie manos={false} />
      <WhatsAppFijo />
    </div>
  );
}
