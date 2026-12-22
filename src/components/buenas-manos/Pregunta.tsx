"use client";

import { useEffect, useRef, useState } from "react";

/**
 * «Pregúntale a tu CRM», para tocar: las tres preguntas sugeridas del CRM con respuestas de ejemplo que
 * se escriben solas. Si alguien escribe la suya, se le dice la verdad: eso se contesta con sus datos.
 */
type Props = { respuestas: Record<string, readonly string[]>; primera: string; probar: { texto: string; href: string } };

export default function Pregunta({ respuestas, primera, probar }: Props) {
  const preguntas = Object.keys(respuestas);
  const [sel, setSel] = useState(primera);
  const [propia, setPropia] = useState("");
  const [n, setN] = useState(0);
  const caja = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState(false);
  const lineas = respuestas[sel];
  const total = lineas ? lineas.join("").length : 0;

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => e?.isIntersecting && (setVisto(true), o.disconnect()), { threshold: 0.45 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!visto || !total) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = requestAnimationFrame(() => setN(total));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const inicio = performance.now() + 420;
    const cuadro = (t: number) => {
      const k = Math.min(total, Math.max(0, Math.floor(((t - inicio) / 1000) * 105)));
      setN(k);
      if (k < total) raf = requestAnimationFrame(cuadro);
    };
    raf = requestAnimationFrame(cuadro);
    return () => cancelAnimationFrame(raf);
  }, [sel, total, visto]);

  const elegir = (q: string) => {
    setN(0);
    setSel(q);
  };
  /** Cuántas letras van antes de cada línea: así cada una sabe cuánto mostrar. */
  const antes = (i: number) => lineas!.slice(0, i).join("").length;
  return (
    <div className="bm-preg" ref={caja}>
      <div className="bm-preg-botones" role="group" aria-label="Preguntas de ejemplo">
        {preguntas.map((q) => (
          <button key={q} type="button" aria-pressed={q === sel} onClick={() => elegir(q)}>
            {q}
          </button>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (propia.trim()) elegir(propia.trim());
          }}
        >
          <label className="bm-oculto" htmlFor="bm-propia">
            Escribe tu propia pregunta
          </label>
          <input id="bm-propia" value={propia} maxLength={90} placeholder="O escribe la tuya" onChange={(e) => setPropia(e.target.value)} />
          <button type="submit">Preguntar</button>
        </form>
      </div>
      <div className="bm-preg-resp" aria-live="polite">
        <p className="bm-preg-q">{sel}</p>
        {lineas ? (
          <>
            {/* El texto entero está siempre para quien usa lector de pantalla; a la vista se escribe solo. */}
            <p className="bm-oculto">{lineas.join(" ")}</p>
            <ul aria-hidden="true">
              {lineas.map((l, i) => {
                const k = Math.max(0, Math.min(l.length, n - antes(i)));
                return (
                  <li key={l}>
                    {l.slice(0, k)}
                    {k > 0 && k < l.length ? <i /> : null}
                    <span>{l.slice(k)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="bm-preg-nota">Ejemplo con datos inventados. En tu cuenta contesta con los tuyos, y solo con los tuyos.</p>
          </>
        ) : (
          <>
            <ul>
              <li>Esa la contesta tu CRM, con tus chats, tus citas y tus ventas.</li>
              <li>Aquí todavía no conozco tu negocio.</li>
            </ul>
            <p>
              <a className="bm-enlace" href={probar.href}>
                {probar.texto}
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
