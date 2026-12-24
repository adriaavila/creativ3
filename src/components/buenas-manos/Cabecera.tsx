import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import { CONOCER, PRODUCTOS_MENU } from "@/lib/buenas-manos";
import { waHola } from "@/lib/buenas-manos-cliente";
import { otro, ruta, type Idioma, type Pagina } from "@/lib/idioma";
import Redes from "./Redes";
import "./marco.css";

/**
 * La cabecera de allok.fun: Productos y Conocer, el otro idioma y «Hablemos». Conocer se abre debajo de la
 * barra; en el celular todo vive en el menú a pantalla completa. Los dos son `popover` del navegador: se
 * cierran con Escape o tocando afuera, sin JavaScript.
 * `fondo`: para páginas que empiezan en papel, donde la barra no puede arrancar transparente.
 * `cambia`: esta misma página en el otro idioma.
 */
type Props = { idioma?: Idioma; activa?: Pagina; cambia?: string; fondo?: boolean };
const T = {
  es: { inicio: "allok, inicio", principal: "Principal", conocer: "Conocer", hablemos: "Hablemos", menu: "Menú", cerrar: "Cerrar el menú", portada: "Inicio", idioma: "Read in English" },
  en: { inicio: "allok, home", principal: "Main", conocer: "Explore", hablemos: "Let's talk", menu: "Menu", cerrar: "Close the menu", portada: "Home", idioma: "Leer en español" },
};

export default function Cabecera({ idioma = "es", activa, cambia, fondo = false }: Props) {
  const t = T[idioma];
  const alla = otro(idioma);
  const enConocer = CONOCER.some((c) => c.pagina === activa);
  const cual = (p: Pagina) => (p === activa ? "page" : undefined);
  const traducir = (corto: boolean) => (
    <Link className="bm-idioma" href={cambia ?? ruta(activa ?? "inicio", alla)} hrefLang={alla} lang={alla} aria-label={corto ? t.idioma : undefined}>
      {corto ? alla.toUpperCase() : t.idioma}
    </Link>
  );
  return (
    <header className="bm-top" data-fondo={fondo || undefined}>
      <Link className="bm-marca" href={ruta("inicio", idioma)} aria-label={t.inicio}>
        <WordmarkSvg />
      </Link>
      <nav className="bm-top-nav" aria-label={t.principal}>
        <Link href={ruta("productos", idioma)} aria-current={cual("productos")}>
          {PRODUCTOS_MENU[idioma]}
        </Link>
        <button type="button" popoverTarget="bm-conocer" aria-current={enConocer || undefined}>
          {t.conocer}
        </button>
        {traducir(true)}
      </nav>
      <a className="bm-top-cta" href={waHola(idioma)} target="_blank" rel="noopener noreferrer">
        {t.hablemos}
      </a>
      <nav className="bm-conocer" id="bm-conocer" popover="auto" aria-label={t.conocer}>
        {CONOCER.map((c) => (
          <Link key={c.pagina} href={ruta(c.pagina, idioma)} aria-current={cual(c.pagina)}>
            <b>{c.nombre[idioma]}</b>
            <span>{c.que[idioma]}</span>
          </Link>
        ))}
      </nav>
      <button className="bm-menu-boton" type="button" popoverTarget="bm-menu" aria-label={t.menu}>
        <i />
        <i />
      </button>
      <div className="bm-menu" id="bm-menu" popover="auto">
        <button className="bm-menu-cerrar" type="button" popoverTarget="bm-menu" popoverTargetAction="hide" aria-label={t.cerrar}>
          <i />
          <i />
        </button>
        <nav aria-label={t.menu}>
          <Link href={ruta("productos", idioma)} aria-current={cual("productos")}>
            {PRODUCTOS_MENU[idioma]}
          </Link>
          <p>{t.conocer}</p>
          {CONOCER.map((c) => (
            <Link key={c.pagina} href={ruta(c.pagina, idioma)} aria-current={cual(c.pagina)}>
              {c.nombre[idioma]}
            </Link>
          ))}
        </nav>
        <div className="bm-menu-pie">
          <Redes />
          {traducir(false)}
        </div>
      </div>
    </header>
  );
}
