import Link from "next/link";
import { ESPALDA, PIE, REDES } from "@/lib/buenas-manos";
import { CONTACT_EMAIL } from "@/lib/contact";
import Manos3D from "./Manos3D";
import ManosQuietas from "./ManosQuietas";
import Soltar from "./Soltar";
import "./escenario.css";
import "./pie.css";

/**
 * El cierre de allok.fun: las manos en 3D de fondo, «Suéltalo. Está en buenas manos.», las redes y los
 * enlaces. Pieza independiente: trae su CSS y sus colores, así la usan la portada y /producto.
 */
type Columna = { titulo: string; enlaces: readonly (readonly [string, string])[] };
const fuera = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {});
const SIN_APPS: [] = [];

export default function Pie({ columnas = PIE }: { columnas?: readonly Columna[] }) {
  return (
    <footer className="bm-pie" id="bm-pie">
      <Manos3D apps={SIN_APPS} espalda={ESPALDA} pista="bm-pie" pie />
      <ManosQuietas />
      <div className="bm-pie-cierre">
        <h2>
          <span>Suéltalo. </span>
          <span>Está en buenas manos.</span>
        </h2>
        <Soltar pista="bm-pie" />
      </div>
      <div className="bm-pie-base">
        <div className="bm-pie-yo">
          <p>allok es la empresa de una persona, Adrián Ávila, y sus agentes de IA.</p>
          <ul>
            {REDES.map((r) => (
              <li key={r.nombre}>
                <a href={r.href} {...fuera(r.href)}>
                  {r.nombre}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
          </ul>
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
