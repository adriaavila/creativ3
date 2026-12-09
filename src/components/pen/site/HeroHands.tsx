import Manos from "@/components/vitrina/Manos";
import ManosTrazo from "@/components/vitrina/ManosTrazo";
import { HERO, SITE_HUMAN, SITE_REGISTER } from "@/lib/pen-site";
import MarketingMode from "./MarketingMode";
import Mk from "./Mk";
import "@/styles/allok/tokens.css";
import "@/styles/allok/allok.css";
import "@/styles/allok/site.css";

// Antes de pintar: ¿este equipo dibuja las manos en WebGL2 o con el trazo?
// Es la misma regla que el guardia de Shell (sin ahorro de datos y sin equipo
// flojo), sin la parte de motion.js, que esta página no carga.
const LIENZO =
  "(function(w,h){var n=navigator,c=n.connection,m=n.deviceMemory,k=n.hardwareConcurrency;h.classList.add(w.WebGL2RenderingContext&&!(c&&c.saveData)&&!(m<=2&&k<=4)?'lienzo-3d':'lienzo-trazo')})(window,document.documentElement)";

/**
 * La portada: tinta, el titular y las manos de «Te toca» de punta a punta.
 * Las manos traen su propio sistema (`.ak`, tema Ink) y leen de ahí sus
 * colores; el texto es del papel de siempre (`.pen`). Al cerrar el lazo,
 * Manos marca esta sección con `data-cerrado` y aparece la respuesta.
 */
export default function HeroHands() {
  return (
    <section id="inicio" className="site-hero" aria-labelledby="site-title">
      <script dangerouslySetInnerHTML={{ __html: LIENZO }} />
      <div className="site-hero-in">
        <h1 id="site-title" className="site-display">
          <Mk m={HERO.title} />{" "}
          <em>
            <Mk m={HERO.titleEm} />
          </em>
        </h1>
        <div className="site-hero-row">
          <p className="site-lead">
            <Mk m={HERO.lead} />
          </p>
          <div className="site-hero-ctas">
            <a className="pen-btn is-big site-btn-paper" href={SITE_REGISTER}>
              {HERO.cta}
            </a>
            <a className="site-ghost" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
              {HERO.human}
            </a>
          </div>
        </div>
      </div>

      <div className="ak site-hands" data-theme="ink">
        <Manos pista={HERO.hint}>
          <ManosTrazo fotos />
        </Manos>
        <p className="respuesta">{HERO.reply}</p>
      </div>

      <div className="site-hero-in site-hero-base">
        <p className="site-hero-note">{HERO.note}</p>
        <MarketingMode label={HERO.mode} />
      </div>
    </section>
  );
}
