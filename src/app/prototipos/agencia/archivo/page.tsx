import type { Metadata } from "next";
import Image from "next/image";
import { Desde, Estado, Ofertas, Shell, Tarjeta } from "@/components/agencia-proto/parts";
import { COMO, CUENTA, OBRAS, obra } from "@/lib/agencia-proto";

// Opción A «El archivo»: el trabajo primero. Prototipo, no se indexa.

export const metadata: Metadata = {
  title: { absolute: "A · El archivo · Prototipo agencia · allok" },
  robots: { index: false, follow: false },
};

export default function Archivo() {
  const destacadas = ["samer", "mistica", "rei-fm"].map(obra);
  return (
    <Shell opcion="A">
      <section className="ag-hero" aria-labelledby="ag-title">
        <p className="pen-label">allok · estudio de Adrián Avila</p>
        <h1 id="ag-title" className="ag-display" data-pen="start">
          Software que tu negocio <em data-pen="underline">usa</em> al día siguiente.
        </h1>
        <p className="ag-lead">
          Webs, sistemas y agentes de IA para negocios reales. {CUENTA.piezas} proyectos, {CUENTA.enUso} en uso hoy. Míralos antes de
          hablar conmigo.
        </p>
      </section>

      <section className="ag-section" id="trabajo" aria-labelledby="indice-title">
        <header className="ag-head is-row">
          <h2 id="indice-title" className="ag-h2">
            Índice
          </h2>
          <p className="ag-muted">Pasa el mouse por un nombre.</p>
        </header>
        <ol className="ag-index">
          {OBRAS.map((o, i) => {
            const img = o.images.find((x) => !x.mobile) ?? o.images[0]!;
            const href = o.casoHref ?? o.liveUrl;
            return (
              <li key={o.id}>
                <a href={href} {...(o.casoHref ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <span className="ag-index-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ag-index-name">{o.name}</span>
                  <span className="ag-index-tipo">{o.tipoEs}</span>
                  <span className="ag-index-line">{o.lineaEs}</span>
                  <Estado status={o.status} />
                  <span className="ag-index-peek" aria-hidden="true">
                    <Image src={img.src} alt="" fill sizes="320px" />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="ag-section" aria-labelledby="destacadas-title">
        <header className="ag-head">
          <p className="pen-label">Tres de cerca</p>
          <h2 id="destacadas-title" className="ag-h2">
            Una constructora, una escuela, <em>un edificio.</em>
          </h2>
        </header>
        <div className="ag-grid is-feature">
          {destacadas.map((o, i) => (
            <Tarjeta key={o.id} o={o} grande={i === 0} />
          ))}
        </div>
      </section>

      <section className="ag-section ag-split" id="historia" aria-labelledby="quien-title">
        <h2 id="quien-title" className="ag-h2">
          Quién <em>lo hace.</em>
        </h2>
        <div className="ag-prose">
          <p>
            Soy Adrián Avila, ingeniero industrial. Empecé midiendo la producción de una fábrica de cerámica en Tarija y pasé tres años
            en SAMER, la constructora, haciendo visibles con datos sus compras, costos y obras.
          </p>
          <p>
            Hoy, desde Venezuela, diseño y construyo el software que destraba un negocio. Trabajo solo, con agentes de IA que escriben
            buena parte del código: desde la primera conversación hasta la entrega hablas conmigo.
          </p>
        </div>
      </section>

      <section className="ag-section" aria-labelledby="como-title">
        <header className="ag-head">
          <h2 id="como-title" className="ag-h2">
            Cómo <em>trabajo.</em>
          </h2>
        </header>
        <ol className="ag-steps">
          {COMO.map((s) => (
            <li key={s.n}>
              <span className="ag-step-n">{s.n}</span>
              <h3>{s.titulo}</h3>
              <p>{s.cuerpo}</p>
            </li>
          ))}
        </ol>
      </section>

      <Desde />
      <Ofertas />
    </Shell>
  );
}
