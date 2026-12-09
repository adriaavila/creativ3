import type { Metadata } from "next";
import { WordmarkSvg } from "@/components/ak/Brand";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { VARIANTS } from "@/lib/pen-variants";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";
import "@/components/pen/variants.css";

// Índice de las variantes en prueba (8 de diciembre de 2026). No se indexa y no
// está en el menú: es para que Adrián compare y elija. Cuando elija, la ganadora
// pasa a la portada o a página de campaña y esta carpeta se va.

export const metadata: Metadata = {
  title: { absolute: "Prototipos de la portada · allok" },
  robots: { index: false, follow: false },
};

const ZERNIO = [
  { fact: "Llegó a US$1M al año en unos 10 meses, con cinco personas y sin equipo de ventas.", href: "https://www.indiehackers.com/post/42RGhUiSGBTIdX6zLsaD" },
  {
    fact: "Desde el primer día compró anuncios sobre búsquedas exactas que ya quieren comprar, y escribió SEO para esas mismas palabras.",
    href: "https://www.indiehackers.com/post/42RGhUiSGBTIdX6zLsaD",
  },
  { fact: "Todo es autoservicio: gratis para empezar, sin tarjeta, sin demos, con precios publicados.", href: "https://zernio.com/pricing" },
  {
    fact: "A cada búsqueda le da su página: una por competidor («Twilio alternative»), una por precio, una por caso de uso.",
    href: "https://zernio.com/alternatives/manychat",
  },
] as const;

export default function Prototipos() {
  return (
    <div className={`pen is-variant ${penFonts}`} lang="es">
      <PenLine />
      <header className="pen-top is-product">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
        <a className="pen-wordmark" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </a>
      </header>

      <main>
        <section className="pen-hero is-product is-index" aria-labelledby="pen-title">
          <p className="pen-label">Prototipos · no publicados</p>
          <h1 id="pen-title" className="pen-display" data-pen="start">
            Tres formas de vender lo <em>mismo.</em>
          </h1>
          <p className="pen-lead">
            Cada una copia una táctica con la que creció Zernio y está hecha para un tipo de búsqueda. El producto, el precio y
            la línea son los mismos.
          </p>
        </section>

        <section className="pen-section" aria-labelledby="pen-site-title">
          <header className="pen-head">
            <p className="pen-label">Nuevo · 9 de diciembre</p>
            <h2 id="pen-site-title" className="pen-h2">
              El sitio <em>completo.</em>
            </h2>
            <p className="pen-sub">
              «La factura» como columna, sentry.io/welcome de inspiración y las manos de vuelta en la portada: menú grande,
              modo marketing, el producto dibujado, precio, confianza y preguntas.
            </p>
          </header>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
          <a className="pen-btn is-big pen-site-open" href="/prototipos/sitio">
            Abrir el sitio
          </a>
        </section>

        <section className="pen-section" aria-labelledby="pen-variants-title">
          <h2 id="pen-variants-title" className="pen-sr">
            Las variantes
          </h2>
          <ol className="pen-variants">
            {VARIANTS.map((v) => (
              <li key={v.id}>
                <p className="pen-variant-n" aria-hidden="true">
                  {v.n}
                </p>
                <div>
                  <h3 className="pen-variant-name">
                    { }
                    <a href={`/prototipos/${v.id}`}>
                      <span data-pen="underline">{v.name}</span>
                    </a>
                  </h3>
                  <dl className="pen-variant-facts">
                    <div>
                      <dt className="pen-label">Copia de Zernio</dt>
                      <dd>{v.copies}</dd>
                    </div>
                    <div>
                      <dt className="pen-label">Para quien busca</dt>
                      <dd>{v.search}</dd>
                    </div>
                    <div>
                      <dt className="pen-label">Se mide con</dt>
                      <dd>{v.measure}</dd>
                    </div>
                  </dl>
                  { }
                  <a className="pen-btn" href={`/prototipos/${v.id}`}>
                    Abrir «{v.name}»
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pen-section" aria-labelledby="pen-zernio-title">
          <header className="pen-head">
            <p className="pen-label">Lo que se copió</p>
            <h2 id="pen-zernio-title" className="pen-h2">
              Cómo creció <em>Zernio.</em>
            </h2>
          </header>
          <ul className="pen-zernio">
            {ZERNIO.map((z) => (
              <li key={z.fact}>
                {z.fact}{" "}
                <a href={z.href} target="_blank" rel="noopener noreferrer">
                  Fuente
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="pen-end is-quiet" aria-labelledby="pen-end-title">
          <h2 id="pen-end-title" className="pen-h2">
            Elige una y la pongo a <em>vender.</em>
          </h2>
          <p className="pen-meter pen-label">
            <span data-pen-meter>0.0 m</span> de tinta
          </p>
        </section>
      </main>
    </div>
  );
}
