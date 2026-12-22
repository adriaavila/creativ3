import Link from "next/link";
import Lienzo from "@/components/galeria/Lienzo";
import { penFonts } from "@/components/pen/fonts";
import { OBRAS_ARTE, type FichaObra } from "@/lib/galeria";
import { otro, ruta, type Idioma } from "@/lib/idioma";
import { SITE_URL, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "../buenas-manos.css";
import "@/components/galeria/galeria.css";

/** Una obra sola, a pantalla completa. Abajo, la ficha y el camino a la siguiente: nada encima del lienzo. */
const T = {
  es: { volver: "La galería", antes: "Anterior", sigue: "Siguiente", idioma: "Read in English" },
  en: { volver: "The gallery", antes: "Previous", sigue: "Next", idioma: "Leer en español" },
};

export default function Obra({ idioma, obra }: { idioma: Idioma; obra: FichaObra }) {
  const t = T[idioma];
  const [i, n] = [OBRAS_ARTE.indexOf(obra), OBRAS_ARTE.length];
  const [antes, sigue] = [OBRAS_ARTE[(i + n - 1) % n]!, OBRAS_ARTE[(i + 1) % n]!];
  const datos = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: obra.titulo[idioma],
    description: obra.ve[idioma],
    artform: idioma === "en" ? "Interactive piece" : "Obra interactiva",
    artMedium: obra.tecnica[idioma],
    dateCreated: obra.ano,
    inLanguage: idioma,
    image: `${SITE_URL}/galeria/${obra.id}.jpg`,
    url: `${SITE_URL}${ruta("galeria", idioma, obra.slug)}`,
    creator: { "@id": `${SITE_URL}/#adrian` },
  };
  return (
    <main className={`pen bm gal-sola ${penFonts}`} lang={idioma}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(datos) }} />
      <Lienzo obra={obra} idioma={idioma} />
      <div className="gal-barra">
        <div>
          <h1>{obra.titulo[idioma]}</h1>
          <p>{obra.gesto[idioma]}</p>
        </div>
        <nav aria-label={t.volver}>
          <Link href={ruta("galeria", idioma, antes.slug)}>{t.antes}</Link>
          <Link href={`${ruta("galeria", idioma)}#${obra.slug[idioma]}`}>{t.volver}</Link>
          <Link href={ruta("galeria", idioma, sigue.slug)}>{t.sigue}</Link>
          <Link className="gal-idioma" href={ruta("galeria", otro(idioma), obra.slug)} hrefLang={otro(idioma)} lang={otro(idioma)} aria-label={t.idioma}>
            {otro(idioma).toUpperCase()}
          </Link>
        </nav>
      </div>
    </main>
  );
}
