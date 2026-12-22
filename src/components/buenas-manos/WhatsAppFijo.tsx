"use client";

import { useEffect, useRef } from "react";
import { WA_HOLA } from "@/lib/buenas-manos-cliente";
import Icono from "./Iconos";

/** El WhatsApp de la esquina: solo las líneas. Las secciones `[data-claro]` y `[data-azul]` le cambian el color. */
export default function WhatsAppFijo() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const debajo = new Set<Element>();
    // Una sola raya a la altura del icono: dice qué sección tiene detrás.
    const mira = new IntersectionObserver(
      (es) => {
        for (const e of es) debajo[e.isIntersecting ? "add" : "delete"](e.target);
        const seccion = [...debajo].at(-1);
        ref.current?.setAttribute("data-sobre", !seccion ? "noche" : seccion.hasAttribute("data-claro") ? "claro" : "azul");
      },
      { rootMargin: "-94% 0px -6% 0px" },
    );
    document.querySelectorAll("[data-claro], [data-azul]").forEach((s) => mira.observe(s));
    return () => mira.disconnect();
  }, []);
  return (
    <a ref={ref} className="bm-wa" href={WA_HOLA} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
      <Icono nombre="whatsapp" />
    </a>
  );
}
