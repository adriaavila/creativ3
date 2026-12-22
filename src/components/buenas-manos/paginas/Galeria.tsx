import Link from "next/link";
import Lienzo from "@/components/galeria/Lienzo";
import Sonido from "@/components/galeria/Sonido";
import { pide } from "@/lib/buenas-manos-cliente";
import { OBRAS_ARTE } from "@/lib/galeria";
import { ruta, type Idioma } from "@/lib/idioma";
import Marco from "../Marco";
import "@/components/galeria/galeria.css";

/** La galería: una pared blanca, una obra por pantalla y la línea del sitio haciendo de cable. */
const T = {
  es: { h1: "Por favor, toca las obras.", bajada: "Seis piezas hechas con código. Se mueven cuando las mueves.", pon: "Poner el sonido de la sala", quita: "Quitar el sonido", grande: "Verla en grande", fin: "¿Y si lo tuyo también se tocara?", boton: "Cuéntame tu idea", idea: "Vengo de la galería y tengo una idea: " },
  en: { h1: "Please touch the art.", bajada: "Six pieces made with code. They move when you move them.", pon: "Play the room's sound", quita: "Stop the sound", grande: "See it full screen", fin: "What if yours could be touched too?", boton: "Tell me your idea", idea: "I come from the gallery and I have an idea: " },
};

export default function Galeria({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  return (
    <Marco idioma={idioma} pagina="galeria">
      <section className="bm-abre gal-abre" aria-labelledby="gal-t">
        <h1 id="gal-t" className="bm-h1">
          {t.h1}
        </h1>
        <div className="bm-abre-dos">
          <p>{t.bajada}</p>
          <Sonido pon={t.pon} quita={t.quita} />
        </div>
      </section>
      <div className="gal-sala" data-claro>
        {OBRAS_ARTE.map((o) => (
          <article key={o.id} id={o.slug[idioma]} className="gal-obra" style={{ "--forma": o.forma } as React.CSSProperties} aria-labelledby={`gal-${o.id}`}>
            <div className="gal-cuelga">
              <svg className="gal-cable" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M50 0V58M20 100L50 58L80 100" />
              </svg>
              <div className="gal-marco">
                <Lienzo obra={o} idioma={idioma} />
              </div>
              <i className="gal-sigue" aria-hidden="true" />
            </div>
            <div className="gal-ficha">
              <h2 id={`gal-${o.id}`}>{o.titulo[idioma]}</h2>
              <p>
                {o.tecnica[idioma]}, {o.ano}
              </p>
              <p className="gal-gesto">{o.gesto[idioma]}</p>
              <Link href={ruta("galeria", idioma, o.slug)}>{t.grande}</Link>
            </div>
          </article>
        ))}
      </div>
      <section className="bm-sigue" aria-labelledby="bm-sigue-t">
        <h2 id="bm-sigue-t" className="bm-h1">
          {t.fin}
        </h2>
        <a className="bm-btn" href={pide(t.idea, idioma)} target="_blank" rel="noopener noreferrer">
          {t.boton}
        </a>
      </section>
    </Marco>
  );
}
