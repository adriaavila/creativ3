"use client";

import { useRef, useState } from "react";
import { SOLTAR, waSoltar } from "@/lib/buenas-manos-cliente";
import { DESCARGA } from "./Manos3D";

/** «Suéltalo»: eliges algo, cae entre las dos manos y ellas lo atajan. Lo que sigue es un mensaje ya escrito. */
export default function Soltar({ pista }: { pista: string }) {
  const [cosa, setCosa] = useState("");
  const [otra, setOtra] = useState("");
  const caja = useRef<HTMLDivElement>(null);

  const soltar = (texto: string, desde: HTMLElement) => {
    setCosa(texto);
    const raiz = document.getElementById(pista);
    const lienzo = raiz?.querySelector("canvas")?.getBoundingClientRect();
    if (!raiz || raiz.dataset.modo !== "vivo" || !lienzo) return;
    const de = desde.getBoundingClientRect();
    const vuela = document.createElement("span");
    vuela.className = "bm-vuela";
    vuela.textContent = texto;
    raiz.append(vuela);
    const r = raiz.getBoundingClientRect();
    const [x0, y0] = [de.left + de.width / 2 - r.left, de.top + de.height / 2 - r.top];
    const [x1, y1] = [lienzo.left + lienzo.width / 2 - r.left, lienzo.top - r.top + lienzo.height * (lienzo.width < 760 ? 0.495 : 0.53)];
    const en = (x: number, y: number, e: number, g = 0) => `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${e}) rotate(${g}deg)`;
    vuela
      .animate(
        [
          { transform: en(x0, y0, 1), opacity: 1, easing: "cubic-bezier(.2,.8,.4,1)" },
          { transform: en((x0 + x1) / 2, Math.min(y0, y1) - 90, 1.15, -7), opacity: 1, offset: 0.55, easing: "cubic-bezier(.6,0,.9,.5)" },
          { transform: en(x1, y1, 0.12, 4), opacity: 0.4 },
        ],
        { duration: 760 },
      )
      .finished.then(() => raiz.dispatchEvent(new CustomEvent(DESCARGA, { detail: 2.4 })))
      .catch(() => undefined)
      .finally(() => vuela.remove());
  };

  return (
    <div className="bm-soltar" ref={caja}>
      <p id="bm-soltar-t">¿Qué quieres soltar?</p>
      <div className="bm-soltar-cosas" role="group" aria-labelledby="bm-soltar-t">
        {SOLTAR.map((c) => (
          <button key={c} type="button" aria-pressed={c === cosa} onClick={(e) => soltar(c, e.currentTarget)}>
            {c}
          </button>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = otra.trim();
            if (v) soltar(v, e.currentTarget);
          }}
        >
          <label className="bm-oculto" htmlFor="bm-otra">
            Otra cosa que quieras soltar
          </label>
          <input id="bm-otra" value={otra} maxLength={60} placeholder="Otra cosa" onChange={(e) => setOtra(e.target.value)} />
        </form>
      </div>
      <a className="bm-btn" href={waSoltar(cosa)} target="_blank" rel="noopener noreferrer">
        {cosa ? "Contarle a Adrián por WhatsApp" : "Cuéntame tu negocio"}
      </a>
      <p className="bm-soltar-nota" aria-live="polite">
        {cosa ? `«${cosa}» ya está en buenas manos. El mensaje va escrito, solo falta que me cuentes cómo lo haces hoy.` : "Te contesto yo, Adrián."}
      </p>
    </div>
  );
}
