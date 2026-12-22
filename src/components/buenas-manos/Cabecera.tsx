import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import { WA_HOLA } from "@/lib/agencia-web";
import { MENU } from "@/lib/buenas-manos";
import Redes from "./Redes";
import "./marco.css";

/**
 * La cabecera de allok.fun: siempre a la vista, también en el celular, donde el menú se abre a pantalla
 * completa. El menú es un `popover` del navegador: se cierra con Escape o tocando afuera, sin JavaScript.
 * `fondo`: para páginas que empiezan en papel, donde la barra no puede arrancar transparente.
 */
export default function Cabecera({ activa, fondo = false }: { activa?: string; fondo?: boolean }) {
  const enlaces = MENU.map((m) => (
    <Link key={m.href} href={m.href} aria-current={m.href === activa ? "page" : undefined}>
      {m.nombre}
    </Link>
  ));
  return (
    <header className="bm-top" data-fondo={fondo || undefined}>
      <Link className="bm-marca" href="/" aria-label="allok, inicio">
        <WordmarkSvg />
      </Link>
      <nav className="bm-top-nav" aria-label="Principal">
        {enlaces}
      </nav>
      <a className="bm-top-cta" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
        Hablemos
      </a>
      <button className="bm-menu-boton" type="button" popoverTarget="bm-menu" aria-label="Menú">
        <i />
        <i />
      </button>
      <div className="bm-menu" id="bm-menu" popover="auto">
        <button className="bm-menu-cerrar" type="button" popoverTarget="bm-menu" popoverTargetAction="hide" aria-label="Cerrar el menú">
          <i />
          <i />
        </button>
        <nav aria-label="Menú">
          <Link href="/">Inicio</Link>
          {enlaces}
        </nav>
        <Redes />
      </div>
    </header>
  );
}
