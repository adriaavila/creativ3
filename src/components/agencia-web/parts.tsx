import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { DESDE, RUTAS, ESTADO_ES, OFERTAS, WA_HOLA, WA_MEDIDA, type Obra } from "@/lib/agencia-web";
import "@/components/pen/pen.css";
import "./agencia.css";

/* Piezas compartidas por los prototipos de la web de agencia. Todo vive bajo
   `.pen.is-agencia`: el papel, la tinta y la línea de siempre. */

/** `home`: la portada, donde Trabajo e Historia son anclas. `opcion`: la etiqueta de un prototipo. */
export function Shell({ opcion, home = false, children, dark = false }: { opcion?: string; home?: boolean; children: ReactNode; dark?: boolean }) {
  const local = home || !!opcion;
  return (
    <div className={`pen is-agencia ${dark ? "has-ink-hero" : ""} ${penFonts}`} lang="es">
      <PenLine />
      {opcion ? <p className="ag-flag">Prototipo {opcion} · no publicado</p> : null}
      <header className="ag-top" data-on={dark ? "ink" : "paper"}>
        <Link className="ag-mark" href={RUTAS.inicio} aria-label="allok, inicio">
          <WordmarkSvg />
        </Link>
        <nav className="ag-nav" aria-label="Principal">
          <a href={local ? "#trabajo" : "/historia#trabajo"}>Trabajo</a>
          <a href={local ? "#historia" : "/historia#historia"}>Historia</a>
          <Link href={RUTAS.productos}>Productos</Link>
          <a className="ag-nav-cta" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
            Hablemos
          </a>
        </nav>
      </header>
      <main>{children}</main>
      <Foot />
    </div>
  );
}

export function Foot() {
  return (
    <footer className="ag-foot">
      <div className="ag-foot-cols">
        <div>
          <p className="ag-foot-title">Agencia</p>
          <Link href={RUTAS.aMedida}>Proyectos a medida</Link>
          <Link href="/historia#trabajo">Todo el trabajo</Link>
          <Link href="/casos">Casos</Link>
        </div>
        <div>
          <p className="ag-foot-title">Productos</p>
          <Link href={RUTAS.agente}>Agente de IA para WhatsApp</Link>
          <Link href="/precio">Precio del agente</Link>
          <a href="https://reiprop.tech" target="_blank" rel="noopener noreferrer">
            Rei · edificios
          </a>
        </div>
        <div>
          <p className="ag-foot-title">Adrián</p>
          <Link href="/adrian">Cuaderno</Link>
          <Link href="/lab">Lab</Link>
          <a href={WA_HOLA} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
      <p className="ag-foot-by">allok · Adrián Avila, ingeniero. Hecho con agentes de IA y revisado a mano.</p>
    </footer>
  );
}

/** La primera captura de escritorio, o la de celular si no hay otra. */
function portada(o: Obra) {
  return o.images.find((i) => !i.mobile) ?? o.images[0]!;
}

export function Estado({ status }: { status: Obra["status"] }) {
  return <span className={`ag-estado is-${status}`}>{ESTADO_ES[status]}</span>;
}

export function Tarjeta({ o, grande = false }: { o: Obra; grande?: boolean }) {
  const img = portada(o);
  const href = o.casoHref ?? o.liveUrl;
  const externo = !o.casoHref;
  return (
    <article className={`ag-card ${grande ? "is-big" : ""}`}>
      <a
        className={`ag-shot ${img.mobile ? "is-phone" : ""}`}
        href={href}
        {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-label={`${o.name}: ${o.lineaEs}`}
      >
        <Image src={img.src} alt={img.alt} fill sizes={grande ? "(max-width: 800px) 100vw, 60vw" : "(max-width: 800px) 100vw, 33vw"} />
      </a>
      <div className="ag-card-meta">
        <p className="ag-card-top">
          <span>{o.tipoEs}</span>
          <Estado status={o.status} />
        </p>
        <h3 className="ag-card-name">{o.name}</h3>
        <p className="ag-card-line">{o.lineaEs}</p>
      </div>
    </article>
  );
}

/** La fila de ofertas sueltas: el agente y lo a medida, cada uno con su página. */
export function Ofertas({ titulo = "Además, productos listos" }: { titulo?: string }) {
  return (
    <section className="ag-section" id="productos" aria-labelledby="ofertas-title">
      <header className="ag-head">
        <p className="pen-label">Ofertas</p>
        <h2 id="ofertas-title" className="ag-h2">
          {titulo}
        </h2>
      </header>
      <div className="ag-offers">
        {OFERTAS.map((of) => (
          <a key={of.id} className="ag-offer" href={of.href}>
            <span className="ag-offer-tag">{of.etiqueta}</span>
            <span className="ag-offer-name">{of.nombre}</span>
            <span className="ag-offer-line">{of.linea}</span>
            <span className="ag-offer-price">{of.precio} →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** El cierre con el precio de entrada. */
export function Desde({ id = "empezar" }: { id?: string }) {
  return (
    <section className="ag-section ag-desde" id={id} aria-labelledby="desde-title">
      <p className="pen-label">Proyectos a medida</p>
      <h2 id="desde-title" className="ag-display is-mid" data-pen="loop">
        Desde <em>{DESDE}.</em>
      </h2>
      <p className="ag-lead">Precio cerrado antes de empezar. Una web, un sistema o un agente, hecho para tu negocio y conmigo de principio a fin.</p>
      <div className="ag-ctas">
        <a className="pen-btn is-big" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
          Cuéntame qué necesitas
        </a>
        <Link className="ag-link" href={RUTAS.aMedida}>
          Qué incluye →
        </Link>
      </div>
    </section>
  );
}
