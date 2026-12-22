import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * «Con IA, sin levantar el lápiz»: la sección que las manos dibujan. Aquí van el título y los textos;
 * la línea la pinta `escena.ts` y `Manos3D` mueve los pasos con ella. Sin 3D queda el dibujo entero,
 * exportado de la misma geometría (`trazo.ts`), con los cuatro pasos debajo.
 */
export default function Lapiz({ titulo, pasos }: { titulo: string; pasos: readonly { titulo: string; cuerpo: string }[] }) {
  return (
    <section id="como" className="bm-lapiz" data-panel data-lapiz data-paso="1" aria-labelledby="bm-como-t">
      <div className="bm-lapiz-fijo">
        <h2 id="bm-como-t" className="bm-h1">
          {titulo}
        </h2>
        <Image className="bm-lapiz-quieto" src="/hero/manos/lapiz.svg" alt="" width={2765} height={410} unoptimized />
        <ol data-pasos>
          {pasos.map((p, i) => (
            <li key={p.titulo} data-n={i + 1} style={{ "--k": i + 1 } as CSSProperties}>
              <h3>{p.titulo}</h3>
              <p>{p.cuerpo}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
