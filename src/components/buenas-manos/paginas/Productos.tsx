import Image from "next/image";
import Link from "next/link";
import { waMedida } from "@/lib/agencia-web.en";
import { textos } from "@/lib/buenas-manos.en";
import { enlaceA, ruta, type Idioma } from "@/lib/idioma";
import { PRODUCT_PATH } from "@/lib/producto";
import Hilo from "../Hilo";
import Marco from "../Marco";

/** Lo que ya está hecho y se usa sin encargar nada (22 de diciembre de 2026). Cada uno dice su estado real. */
const T = {
  es: { h1: "Lo que ya está listo para usar.", bajada: "Cuando el mismo problema se repite en muchos negocios, lo vuelvo producto.", precio: "después desde US$49 al mes", agente: "Ver allok CRM", falta: "¿Lo tuyo no está aquí?", boton: "Cuéntame tu operación", asi: "Así lo construyo dentro de tu negocio" },
  en: { h1: "Ready to use today.", bajada: "When the same problem shows up in many businesses, I turn it into a product.", precio: "then from US$49 a month", agente: "See allok CRM", falta: "Don't see yours here?", boton: "Tell me about your operation", asi: "How I build it inside your business" },
};

export default function Productos({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  const productos = ["allok-crm", "rei", "nodria"].map((id) => {
    const app = textos(idioma).APPS.find((a) => a.id === id)!;
    if (id !== "allok-crm") return { ...app, nota: app.estado };
    return { ...app, nota: `${app.estado}, ${t.precio}`, enlace: { texto: t.agente, href: PRODUCT_PATH[idioma] } };
  });
  return (
    <Marco idioma={idioma} pagina="productos">
      <section className="bm-abre" aria-labelledby="bm-prod-t">
        <h1 id="bm-prod-t" className="bm-h1">
          {t.h1}
        </h1>
        <p>{t.bajada}</p>
      </section>
      <ol className="bm-hilo" data-claro>
        {productos.map((p, i) => (
          <li key={p.id} data-lado={i % 2 ? "izq" : "der"}>
            <Hilo i={i} />
            <div className="bm-hilo-fila">
              <div className="bm-hilo-texto">
                <h2>{p.nombre}</h2>
                <p className="bm-que">{p.frase}</p>
                <ul>
                  {p.hechos.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p>{p.nota}</p>
                {p.enlace ? (
                  <a className="bm-enlace" {...enlaceA(p.enlace.href, idioma)}>
                    {p.enlace.texto}
                  </a>
                ) : null}
              </div>
              <div className="bm-hilo-foto" data-tipo="app">
                <Image src={p.pantalla} alt={p.alt} fill sizes="300px" priority={i === 0} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <section className="bm-sigue" aria-labelledby="bm-sigue-t">
        <h2 id="bm-sigue-t" className="bm-h1">
          {t.falta}
        </h2>
        <a className="bm-btn" href={waMedida(idioma)} target="_blank" rel="noopener noreferrer">
          {t.boton}
        </a>
        <Link className="bm-enlace" href={ruta("comoTrabajo", idioma)}>
          {t.asi}
        </Link>
      </section>
    </Marco>
  );
}
