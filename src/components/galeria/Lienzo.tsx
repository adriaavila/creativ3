"use client";

import { useEffect, useRef } from "react";
import type { FichaObra, ObraId } from "@/lib/galeria";
import type { Idioma } from "@/lib/idioma";
import type { Montar } from "./lienzo";

/** Cada obra se descarga sola, cuando le toca. */
const OBRAS: Record<ObraId, () => Promise<Montar>> = {
  aftertouch: () => import("./obras/aftertouch").then((m) => m.aftertouch),
  "te-toca": () => import("./obras/te-toca").then((m) => m.teToca),
  distancia: () => import("./obras/distancia").then((m) => m.distancia),
  letras: () => import("./obras/letras").then((m) => m.letras),
  todavia: () => import("./obras/todavia").then((m) => m.todavia),
  "un-dia": () => import("./obras/un-dia").then((m) => m.unDia),
};

export default function Lienzo({ obra, idioma }: { obra: FichaObra; idioma: Idioma }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const lienzo = ref.current!;
    let [baja, muerto]: [(() => void) | null, boolean] = [null, false];
    // Se cuelga un poco antes de llegar a ella.
    const mira = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        mira.disconnect();
        Promise.all([OBRAS[obra.id](), import("./lienzo")]).then(([montar, { colgar }]) => {
          if (!muerto) baja = colgar(lienzo, montar, idioma);
        });
      },
      { rootMargin: "60% 0px" },
    );
    mira.observe(lienzo);
    return () => {
      muerto = true;
      mira.disconnect();
      baja?.();
    };
  }, [obra.id, idioma]);
  return (
    <canvas ref={ref} className="gal-lienzo" style={{ background: obra.fondo }} tabIndex={0} role="img" aria-label={`${obra.ve[idioma]} ${obra.gesto[idioma]}`}>
      {obra.ve[idioma]}
    </canvas>
  );
}
