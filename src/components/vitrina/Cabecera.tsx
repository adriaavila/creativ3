"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import Escribeme from "./Escribeme";

// Desde /work y las demás páginas. Sobre mí y Cómo empezamos salieron de la portada y viven en /work; el trabajo
// de la portada ahora es #obras.
// Desde la portada de la empresa (18-12): lo que se vende, el trabajo y cómo se empieza, todo en la portada.
const NAV = [
  { href: "/#productos", label: "Products" },
  { href: "/#obras", label: "Work" },
  { href: "/#como", label: "How it works" },
  { href: "/work#sobre-mi", label: "About" },
];

/**
 * La cabecera del sistema en /work: la marca a la izquierda, los enlaces y
 * la acción a la derecha; se aparta al bajar y toma el tema de lo que tiene
 * debajo (Ink sobre la apertura, Cloud sobre el trabajo). En el celular
 * quedan la marca y el botón. La de la portada (la marca y el enlace al
 * agente) es CabeceraPortada, sin JavaScript.
 */
export default function Cabecera() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    let raf = 0;
    const seguir = () => {
      raf = 0;
      // Sticky at the top: its edge is always its height, even while it slides away.
      // An open sheet (Ficha) doesn't count: under it the header keeps the page's theme.
      const debajo = document
        .elementsFromPoint(window.innerWidth / 2, h.offsetHeight + 1)
        .find((e) => !h.contains(e) && !e.closest(".ficha"));
      // The section's theme, not a window's inside it (a Cloud capture on a
      // blue sheet): the outermost one below the page's own.
      let tema: string | undefined;
      for (let t = debajo?.closest<HTMLElement>("[data-theme]"); t; t = t.parentElement?.closest<HTMLElement>("[data-theme]")) {
        if (tema && t.classList.contains("ak")) break;
        tema = t.dataset.theme;
      }
      if (tema && h.dataset.theme !== tema) h.dataset.theme = tema;
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(seguir);
    };
    seguir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <header ref={ref} className="header" data-hide-on-scroll data-theme="ink">
      <a className="btn btn-primary saltar" href="#contenido">
        Skip to content
      </a>
      <Link className="wordmark" href="/" aria-label="allok, home">
        <WordmarkSvg />
      </Link>
      <span />
      <nav className="header-end" aria-label="Main">
        {NAV.map((n) => (
          <Link key={n.href} className="btn btn-link" href={n.href}>
            {n.label}
          </Link>
        ))}
        <Escribeme flecha={false}>Message me</Escribeme>
      </nav>
    </header>
  );
}
