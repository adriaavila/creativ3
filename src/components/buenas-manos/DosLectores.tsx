"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Idioma } from "@/lib/idioma";

const T = {
  es: { alt: "La portada de allok.fun: dos manos, una humana y una de robot, con el logo de allok entre las yemas", mover: "Mover el corte entre lo que ve una persona y lo que lee una IA", persona: "Lo que ve una persona", ia: "Lo que lee una IA" },
  en: { alt: "allok.fun's home: two hands, one human and one robotic, with allok's logo between the fingertips", mover: "Move the cut between what a person sees and what an AI reads", persona: "What a person sees", ia: "What an AI reads" },
};

/** Esta misma página, vista por una persona y leída por una IA. El corte se arrastra y el texto se acomoda. */
export default function DosLectores({ texto, idioma }: { texto: string; idioma: Idioma }) {
  const t = T[idioma];
  const [x, setX] = useState(50);
  return (
    <figure className="bm-dos" style={{ "--x": `${x}%` } as CSSProperties}>
      <div className="bm-dos-marco">
        <pre aria-hidden="true">{texto}</pre>
        <div className="bm-dos-persona">
          <Image src="/hero/manos/compartir-sueltalo.jpg" alt={t.alt} width={1200} height={630} sizes="(max-width: 760px) 100vw, 720px" />
        </div>
        <i aria-hidden="true" />
        <input type="range" min={12} max={76} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label={t.mover} />
      </div>
      <figcaption>
        <span>{t.persona}</span>
        <span>{t.ia}</span>
      </figcaption>
    </figure>
  );
}
