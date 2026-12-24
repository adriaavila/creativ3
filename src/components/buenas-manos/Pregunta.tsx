"use client";

import { useEffect, useRef, useState } from "react";
import type { Idioma } from "@/lib/idioma";

/**
 * «Pregúntale a tu CRM», para tocar: las tres preguntas sugeridas del CRM con respuestas de ejemplo que
 * se escriben solas. Si alguien escribe la suya, se le dice la verdad: eso se contesta con sus datos.
 */
const T = {
  es: { ejemplos: "Preguntas de ejemplo", propia: "Escribe tu propia pregunta", tuya: "O escribe la tuya", preguntar: "Preguntar", nota: "Ejemplo con datos inventados. En tu cuenta contesta con los tuyos, y solo con los tuyos.", honesta: ["Esa la contesta tu CRM, con tus chats, tus citas y tus ventas.", "Aquí todavía no conozco tu negocio."] },
  en: { ejemplos: "Sample questions", propia: "Write your own question", tuya: "Or write your own", preguntar: "Ask", nota: "A sample with made-up data. In your account it answers with yours, and only yours.", honesta: ["Your CRM answers that one, with your chats, your appointments and your sales.", "Here I don't know your business yet."] },
};
type Props = { idioma: Idioma; respuestas: Record<string, readonly string[]>; primera: string; probar: { texto: string; href: string } };

export default function Pregunta({ idioma, respuestas, primera, probar }: Props) {
  const t = T[idioma];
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
      <div className="bm-preg-botones" role="group" aria-label={t.ejemplos}>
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
            {t.propia}
          </label>
          <input id="bm-propia" value={propia} maxLength={90} placeholder={t.tuya} onChange={(e) => setPropia(e.target.value)} />
          <button type="submit">{t.preguntar}</button>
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
            <p className="bm-preg-nota">{t.nota}</p>
          </>
        ) : (
          <>
            <ul>
              {t.honesta.map((l) => (
                <li key={l}>{l}</li>
              ))}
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
