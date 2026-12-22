import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";
import "@/components/buenas-manos/historias.css";
import { penFonts } from "@/components/pen/fonts";
import { OFERTAS, WA_MEDIDA } from "@/lib/agencia-web";
import { APPS } from "@/lib/buenas-manos";

// Lo que ya está hecho y se usa sin encargar nada (22 de diciembre de 2026). Cada uno dice su estado real.

export const metadata: Metadata = {
  title: { absolute: "Productos · allok" },
  description: "Software listo para usar: un agente de IA para WhatsApp desde US$49 al mes, Rei para administrar edificios y Nodria para docentes.",
  alternates: { canonical: "/productos" },
};

const PRECIO_AGENTE = OFERTAS.find((o) => o.id === "agente")!;
const PRODUCTOS = ["allok-crm", "rei", "nodria"].map((id) => {
  const app = APPS.find((a) => a.id === id)!;
  if (id !== "allok-crm") return { ...app, nota: app.estado };
  return { ...app, nota: `${app.estado}, después ${PRECIO_AGENTE.precio}`, enlace: { texto: "Ver el agente de WhatsApp", href: PRECIO_AGENTE.href } };
});
const TRAMO = { der: "M50 0 C50 26 74 14 74 50 S50 74 50 100", izq: "M50 0 C50 26 26 14 26 50 S50 74 50 100" };

export default function Productos() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <Cabecera activa="/productos" />
      <main>
        <section className="bm-abre" aria-labelledby="bm-prod-t">
          <h1 id="bm-prod-t" className="bm-h1">
            Lo que ya está listo para usar.
          </h1>
          <p>Cuando el mismo problema se repite en muchos negocios, lo vuelvo producto.</p>
        </section>
        <ol className="bm-hilo" data-claro>
          {PRODUCTOS.map((p, i) => (
            <li key={p.id} data-lado={i % 2 ? "izq" : "der"}>
              <svg className="bm-hilo-linea" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={i % 2 ? TRAMO.izq : TRAMO.der} />
              </svg>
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
                    <a className="bm-enlace" href={p.enlace.href} {...(p.enlace.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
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
            ¿Lo tuyo no está aquí?
          </h2>
          <a className="bm-btn" href={WA_MEDIDA} target="_blank" rel="noopener noreferrer">
            Cuéntame tu operación
          </a>
          <Link className="bm-enlace" href="/a-medida">
            Así lo construyo dentro de tu negocio
          </Link>
        </section>
      </main>
      <Pie manos={false} />
      <WhatsAppFijo />
    </div>
  );
}
