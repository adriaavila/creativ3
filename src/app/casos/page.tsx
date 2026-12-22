import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import { penFonts } from "@/components/pen/fonts";
import { WA_HOLA } from "@/lib/buenas-manos-cliente";
import { HISTORIAS_EN_ORDEN } from "@/lib/casos";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";
import "@/components/buenas-manos/historias.css";

const TITULO = "Historias: qué se trababa y qué construí";
const DESCRIPCION =
  "Una constructora, un edificio, una lavandería, una escuela de natación: qué se trababa en cada negocio, qué software construí adentro y cómo quedó, con capturas reales.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/casos" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "/casos", type: "website", locale: "es" },
};

/** El tramo de la línea que pasa detrás de cada captura. Entra y sale por el centro: ocho tramos, una sola línea. */
const TRAMO = { der: "M50 0 C50 26 74 14 74 50 S50 74 50 100", izq: "M50 0 C50 26 26 14 26 50 S50 74 50 100" };

export default function Historias() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <Cabecera activa="/casos" />
      <main>
        <section className="bm-abre" aria-labelledby="bm-hist-t">
          <h1 id="bm-hist-t" className="bm-h1">
            Todo empezó con algo que se trababa.
          </h1>
          <p>Ocho negocios contados desde adentro: cómo estaba, qué construí y cómo quedó.</p>
        </section>
        <ol className="bm-hilo" data-claro>
          {HISTORIAS_EN_ORDEN.map((c, i) => (
            <li key={c.slug} data-lado={i % 2 ? "izq" : "der"}>
              <svg className="bm-hilo-linea" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={i % 2 ? TRAMO.izq : TRAMO.der} />
              </svg>
              <Link className="bm-hilo-fila" href={`/casos/${c.slug}`}>
                <div className="bm-hilo-texto">
                  <h2>{c.voz}</h2>
                  <p>
                    <b>{c.client}</b>
                    {c.sector}
                  </p>
                </div>
                <div className="bm-hilo-foto" data-tipo={c.cover.kind}>
                  <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(max-width: 760px) 92vw, 640px" priority={i === 0} />
                </div>
              </Link>
            </li>
          ))}
        </ol>
        <section className="bm-sigue" aria-labelledby="bm-sigue-t">
          <h2 id="bm-sigue-t" className="bm-h1">
            ¿Y en tu negocio, qué se traba?
          </h2>
          <a className="bm-btn" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
            Cuéntame tu negocio
          </a>
        </section>
      </main>
      <Pie manos={false} />
      <WhatsAppFijo />
    </div>
  );
}
