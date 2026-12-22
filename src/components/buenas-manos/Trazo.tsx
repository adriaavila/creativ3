"use client";

import { useEffect, useRef } from "react";

/**
 * Una sola línea: la frase, la ventana dibujada, los agentes dando vueltas y el visto bueno.
 * Un solo «M»: con más, el guion del trazo empieza de nuevo en cada tramo y la línea se adelanta al lápiz.
 */
const LINEA =
  "M8 214 C40 214 44 200 44 176 V104 Q44 78 70 78 H196 Q222 78 222 104 V156 Q222 182 196 182 H112 L78 214 L84 182 " +
  "C120 236 250 232 306 214 C340 204 344 196 344 170 V92 Q344 70 366 70 H524 Q546 70 546 92 V108 H346 H546 V192 Q546 214 524 214 H366 Q344 214 344 194 Q344 214 366 214 H524 " +
  "C590 214 616 214 640 190 C690 138 640 74 690 74 C740 74 740 200 690 200 C640 200 676 74 736 74 C796 74 790 200 740 200 C690 200 728 74 788 74 C848 74 842 206 800 206 " +
  "C870 232 916 214 944 142 L990 204 L1118 66";

export default function Trazo({ pasos }: { pasos: readonly { titulo: string; cuerpo: string }[] }) {
  const caja = useRef<HTMLDivElement>(null);
  const linea = useRef<SVGPathElement>(null);
  const punta = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const [c, l, p] = [caja.current, linea.current, punta.current];
    if (!c || !l || !p || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const largo = l.getTotalLength();
    let hecho = 0;
    let raf = 0;
    let antes = 0;
    const poner = () => {
      l.style.strokeDasharray = `${largo}`;
      l.style.strokeDashoffset = `${largo * (1 - hecho)}`;
      const q = l.getPointAtLength(largo * hecho);
      p.setAttribute("cx", `${q.x}`);
      p.setAttribute("cy", `${q.y}`);
    };
    // El lápiz sigue al scroll con un poco de retraso, y nunca borra lo dibujado.
    const cuadro = (t: number) => {
      raf = 0;
      const caj = c.getBoundingClientRect();
      const meta = Math.min(1, Math.max(hecho, (innerHeight * 0.86 - caj.top) / (innerHeight * 0.55)));
      const dt = Math.min(0.05, antes ? (t - antes) / 1000 : 1 / 60);
      antes = t;
      hecho += (meta - hecho) * (1 - Math.exp(-5 * dt));
      if (meta - hecho < 0.001) hecho = meta;
      poner();
      if (hecho < meta) raf = requestAnimationFrame(cuadro);
      else antes = 0;
    };
    const mirar = () => {
      if (!raf && hecho < 1) raf = requestAnimationFrame(cuadro);
    };
    poner();
    mirar();
    addEventListener("scroll", mirar, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", mirar);
    };
  }, []);

  return (
    <div className="bm-trazo" ref={caja}>
      <svg viewBox="0 0 1200 250" aria-hidden="true">
        <path ref={linea} d={LINEA} />
        <circle ref={punta} cx="1118" cy="66" r="9" />
      </svg>
      <ol>
        {pasos.map((p) => (
          <li key={p.titulo}>
            <h3>{p.titulo}</h3>
            <p>{p.cuerpo}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
