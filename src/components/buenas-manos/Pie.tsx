import Link from "next/link";
import { CONOCER, ESPALDA } from "@/lib/buenas-manos";
import { PAGINAS, otro, ruta, type Idioma } from "@/lib/idioma";
import Manos3D from "./Manos3D";
import ManosQuietas from "./ManosQuietas";
import Redes from "./Redes";
import Soltar from "./Soltar";
import "./escenario.css";
import "./marco.css";
import "./pie.css";

/**
 * El cierre de allok.fun. La portada abre con «Suéltalo»; aquí se pregunta qué, y las manos lo atajan.
 * Sin `manos` quedan las redes y Conocer, para las páginas que ya tienen su propio final.
 */
const T = {
  es: { suelta: "¿Qué quieres soltar?", frase: "Software con IA, hecho dentro de tu negocio.", nav: "Conocer", ias: "Para agentes de IA", idioma: "English", privacidad: ["Privacidad", "/es/privacidad"], terminos: ["Términos", "/es/terminos"] },
  en: { suelta: "What do you want to let go of?", frase: "Software with AI, built inside your business.", nav: "Explore", ias: "For AI agents", idioma: "Español", privacidad: ["Privacy", "/en/privacy"], terminos: ["Terms", "/en/terms"] },
} as const;
const SIN_APPS: [] = [];

export default function Pie({ idioma = "es", cambia, manos = true }: { idioma?: Idioma; cambia?: string; manos?: boolean }) {
  const t = T[idioma];
  const alla = otro(idioma);
  return (
    <footer className="bm-pie" id="bm-pie">
      {manos ? (
        <>
          <Manos3D apps={SIN_APPS} espalda={ESPALDA} pista="bm-pie" pie />
          <ManosQuietas />
          <div className="bm-pie-cierre">
            <h2 id="bm-pie-t">{t.suelta}</h2>
            <Soltar pista="bm-pie" idioma={idioma} />
          </div>
        </>
      ) : null}
      <div className="bm-pie-base">
        <div className="bm-pie-yo">
          <p>{t.frase}</p>
          <Redes />
        </div>
        <div className="bm-pie-abajo">
          <nav aria-label={t.nav}>
            {CONOCER.map((c) => (
              <Link key={c.pagina} href={ruta(c.pagina, idioma)}>
                {c.nombre[idioma]}
              </Link>
            ))}
            <a href={idioma === "en" ? "/en/llms.txt" : "/llms.txt"}>{t.ias}</a>
          </nav>
          <p className="bm-pie-legal">
            <Link href={cambia ?? PAGINAS.inicio[alla]} hrefLang={alla} lang={alla}>
              {t.idioma}
            </Link>
            <Link href={t.privacidad[1]}>{t.privacidad[0]}</Link>
            <Link href={t.terminos[1]}>{t.terminos[0]}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
