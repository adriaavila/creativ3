"use client";

import { useEffect, useRef } from "react";
import LineIcon from "./LineIcon";

/**
 * El WhatsApp de la esquina inferior derecha, igual que en la portada: solo las
 * líneas, con el globo del color de lo que tiene detrás. La página es clara; las
 * secciones `[data-oscuro]` (el cierre y el pie) lo vuelven claro sobre negro.
 */
export default function WhatsAppCorner({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const debajo = new Set<Element>();
    // Una raya a la altura del icono dice qué sección tiene detrás.
    const mira = new IntersectionObserver(
      (es) => {
        for (const e of es) debajo[e.isIntersecting ? "add" : "delete"](e.target);
        ref.current?.setAttribute("data-sobre", debajo.size ? "noche" : "claro");
      },
      { rootMargin: "-94% 0px -6% 0px" },
    );
    document.querySelectorAll("[data-oscuro]").forEach((s) => mira.observe(s));
    return () => mira.disconnect();
  }, []);
  return (
    <a ref={ref} className="pd-wa-fijo" data-sobre="claro" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <LineIcon name="whatsapp" />
    </a>
  );
}
