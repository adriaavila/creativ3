import Link from "next/link";
import { ESPALDA, PIE } from "@/lib/buenas-manos";
import Manos3D from "./Manos3D";
import ManosQuietas from "./ManosQuietas";
import Redes from "./Redes";
import Soltar from "./Soltar";
import "./escenario.css";
import "./marco.css";
import "./pie.css";

/**
 * El cierre de allok.fun. La portada abre con «Suéltalo»; aquí se pregunta qué, y las manos lo atajan.
 * Sin `manos` quedan las redes y los enlaces, para las páginas que ya tienen su propio final.
 */
type Columna = { titulo: string; enlaces: readonly (readonly [string, string])[] };
const fuera = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {});
const SIN_APPS: [] = [];

export default function Pie({ columnas = PIE, manos = true }: { columnas?: readonly Columna[]; manos?: boolean }) {
  return (
    <footer className="bm-pie" id="bm-pie">
      {manos ? (
        <>
          <Manos3D apps={SIN_APPS} espalda={ESPALDA} pista="bm-pie" pie />
          <ManosQuietas />
          <div className="bm-pie-cierre">
            <h2 id="bm-pie-t">¿Qué quieres soltar?</h2>
            <Soltar pista="bm-pie" />
          </div>
        </>
      ) : null}
      <div className="bm-pie-base">
        <div className="bm-pie-yo">
          <p>Software con IA, hecho dentro de tu negocio.</p>
          <Redes />
        </div>
        <nav aria-label="Pie de página">
          {columnas.map((c) => (
            <div key={c.titulo}>
              <p>{c.titulo}</p>
              {c.enlaces.map(([texto, href]) => (
                <a key={href} href={href} {...fuera(href)}>
                  {texto}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <p className="bm-pie-legal">
          <Link href="/es/privacidad">Privacidad</Link>
          <Link href="/es/terminos">Términos</Link>
        </p>
      </div>
    </footer>
  );
}
