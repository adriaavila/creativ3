import Image from "next/image";
import Link from "next/link";
import { ESTADO_ES, OBRAS } from "@/lib/agencia-web";
import { waHola } from "@/lib/buenas-manos-cliente";
import { CASOS } from "@/lib/casos";
import { historias } from "@/lib/casos.en";
import { enlaceA, ruta, type Idioma } from "@/lib/idioma";
import Hilo from "../Hilo";
import Marco from "../Marco";

const T = {
  es: { h1: "Todo empezó con algo que se trababa.", bajada: "Ocho negocios contados desde adentro: cómo estaba, qué construí y cómo quedó.", otras: "También hice esto.", sigue: "¿Y en tu negocio, qué se traba?", boton: "Cuéntame tu negocio" },
  en: { h1: "It all started with something stuck.", bajada: "Eight businesses, told from the inside: how it was, what I built and how it turned out.", otras: "I also made these.", sigue: "What gets stuck in your business?", boton: "Tell me about your business" },
};
const ESTADO_EN = { launched: "In use", improving: "Growing", demo: "Demo", prototype: "Prototype" } as const;
const CONTADAS = new Set(CASOS.flatMap((c) => c.projectIds));
/** Lo que no tiene su historia larga. */
const OTRAS = OBRAS.filter((o) => !CONTADAS.has(o.id) && o.liveUrl);

export default function Historias({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  return (
    <Marco idioma={idioma} pagina="historias">
      <section className="bm-abre" aria-labelledby="bm-hist-t">
        <h1 id="bm-hist-t" className="bm-h1">
          {t.h1}
        </h1>
        <p>{t.bajada}</p>
      </section>
      <ol className="bm-hilo" data-claro>
        {historias(idioma).map((c, i) => (
          <li key={c.slug} data-lado={i % 2 ? "izq" : "der"}>
            <Hilo i={i} />
            <Link className="bm-hilo-fila" href={ruta("historias", idioma, c.slug)}>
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
      <section id={idioma === "en" ? "all" : "todo"} className="bm-otras" data-claro aria-labelledby="bm-otras-t">
        <h2 id="bm-otras-t" className="bm-h2">
          {t.otras}
        </h2>
        <ul>
          {OTRAS.map((o) => (
            <li key={o.id}>
              <a {...enlaceA(o.liveUrl!, idioma)}>
                <b>{o.name}</b>
                <span>{idioma === "en" ? o.linea : o.lineaEs}</span>
                <span>{idioma === "en" ? ESTADO_EN[o.status] : ESTADO_ES[o.status]}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="bm-sigue" aria-labelledby="bm-sigue-t">
        <h2 id="bm-sigue-t" className="bm-h1">
          {t.sigue}
        </h2>
        <a className="bm-btn" href={waHola(idioma)} target="_blank" rel="noopener noreferrer">
          {t.boton}
        </a>
      </section>
    </Marco>
  );
}
