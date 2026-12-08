import type { ReactNode } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { VARIANTS, registerFor, talkFor, type VariantId } from "@/lib/pen-variants";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";
import "@/components/pen/variants.css";

/**
 * Lo que comparten las variantes de /prototipos: la línea, la barra de arriba
 * con «Empieza gratis» (la acción de autoservicio, como en Zernio), el pie de
 * la portada y un selector chico para saltar entre variantes desde el celular.
 */
export default function VariantShell({ variant, children }: { variant: VariantId; children: ReactNode }) {
  return (
    <div className={`pen is-variant ${penFonts}`} lang="es">
      <PenLine />

      <header className="pen-top is-product">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
        <a className="pen-wordmark" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </a>
        <div className="pen-top-actions">
          <a className="pen-top-talk" href={talkFor(variant)} target="_blank" rel="noopener noreferrer">
            Hablemos
          </a>
          <a className="pen-btn is-small" href={registerFor(variant)}>
            Empieza gratis
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer className="pen-foot">
        <p>allok · hecho por Adrián Ávila</p>
        <nav aria-label="Más de allok">
          {/* eslint-disable @next/next/no-html-link-for-pages -- <a> simples, sin JS de next/link */}
          <a href="/adrian">El cuaderno de Adrián</a>
          <a href="/work">Trabajo</a>
          <a href="/es/privacidad">Privacidad</a>
          <a href="/es/terminos">Términos</a>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
        </nav>
      </footer>

      <nav className="pen-proto" aria-label="Variantes en prueba">
        {/* eslint-disable @next/next/no-html-link-for-pages -- <a> simples, sin JS de next/link */}
        <a href="/prototipos">Prototipo</a>
        {VARIANTS.map((v) => (
          <a key={v.id} href={`/prototipos/${v.id}`} aria-current={v.id === variant ? "page" : undefined} title={v.name}>
            {v.n}
          </a>
        ))}
        {/* eslint-enable @next/next/no-html-link-for-pages */}
      </nav>
    </div>
  );
}
