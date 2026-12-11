"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MOMENTS_SITE } from "@/lib/pen-site";
import { FrameAgenda, FrameNight, FramePush } from "./Frames";

const FRAMES = { contesta: FrameNight, agenda: FrameAgenda, avisa: FramePush } as const;

/**
 * «Catch it. Fix it. Move on.», en allok: tres palabras grandes que son las
 * pestañas, y debajo el momento del día con su cuadro. No avanza solo: cambia
 * cuando quien visita toca una palabra o las flechas.
 */
export default function Moments() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // El cuadro cambia de alto: la línea vuelve a medir.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    box.current?.closest(".pen")?.dispatchEvent(new CustomEvent("pen:redraw", { detail: null }));
  }, [current]);

  const go = (i: number, focus = false) => {
    const n = (i + MOMENTS_SITE.length) % MOMENTS_SITE.length;
    setCurrent(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(i + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(i - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(MOMENTS_SITE.length - 1, true);
    }
  };

  const m = MOMENTS_SITE[current] ?? MOMENTS_SITE[0];
  const Frame = FRAMES[m.id as keyof typeof FRAMES];

  return (
    <div className="site-moments" ref={box}>
      <div className="site-words" role="tablist" aria-label="Un día con tu agente">
        {MOMENTS_SITE.map((x, i) => {
          const last = x.word.split(" ");
          const tail = last.pop();
          return (
            <button
              key={x.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`momento-${x.id}`}
              aria-selected={i === current}
              aria-controls="momento-panel"
              tabIndex={i === current ? 0 : -1}
              className="site-word"
              onClick={() => go(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {i === MOMENTS_SITE.length - 1 ? (
                <>
                  {last.length ? `${last.join(" ")} ` : null}
                  <em>{tail}</em>
                </>
              ) : (
                x.word
              )}
            </button>
          );
        })}
      </div>

      <div className="site-moment" role="tabpanel" id="momento-panel" tabIndex={0} aria-labelledby={`momento-${m.id}`}>
        <div className="site-moment-text">
          <p className="site-moment-n">
            {current + 1} de {MOMENTS_SITE.length}
          </p>
          <h3 className="site-moment-title">{m.title}</h3>
          <p className="site-moment-body">{m.body}</p>
          <div className="site-moment-arrows">
            <button type="button" onClick={() => go(current - 1)} aria-label="Momento anterior">
              ←
            </button>
            <button type="button" onClick={() => go(current + 1)} aria-label="Momento siguiente">
              →
            </button>
          </div>
        </div>
        <div className="site-moment-frame" key={m.id}>
          <Frame />
          {current < 2 ? (
            <button type="button" className="site-story-next pen-link" onClick={() => go(current + 1, true)}>
              {current === 0 ? "Ver la cita en la agenda" : "Ver el aviso a la escuela"} →
            </button>
          ) : <a href="#final" className="site-story-next pen-link">Preguntarle a allok →</a>}
        </div>
      </div>
    </div>
  );
}
