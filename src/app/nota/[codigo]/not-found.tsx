import SiteShell from "@/components/pen/site/SiteShell";
import { registroDesde } from "@/lib/ranking";
import "@/components/ranking/ranking.css";

/** Un código mal copiado o que ya no existe: se dice, y queda una salida hacia el producto. */
export default function NotFound() {
  return (
    <SiteShell>
      <section className="pen-hero is-product is-answer rk" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <h1 id="pen-title" className="pen-display" data-pen="start">
          No encontramos esa <em>nota.</em>
        </h1>
        <div className="pen-answer">
          <p className="pen-answer-note">Revisa que el enlace esté completo, tal como te lo mandamos.</p>
          <div className="pen-cta-row">
            <a className="pen-btn is-big" href={registroDesde("nota")}>
              Prueba allok 7 días gratis
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
