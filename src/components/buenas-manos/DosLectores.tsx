"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

/** Esta misma página, vista por una persona y leída por una IA. El corte se arrastra y el texto se acomoda. */
export default function DosLectores({ texto }: { texto: string }) {
  const [x, setX] = useState(50);
  return (
    <figure className="bm-dos" style={{ "--x": `${x}%` } as CSSProperties}>
      <div className="bm-dos-marco">
        <pre aria-hidden="true">{texto}</pre>
        <div className="bm-dos-persona">
          <Image src="/hero/manos/compartir-sueltalo.jpg" alt="La portada de allok.fun: dos manos, una humana y una de robot, con el logo de allok entre las yemas" width={1200} height={630} sizes="(max-width: 760px) 100vw, 720px" />
        </div>
        <i aria-hidden="true" />
        <input type="range" min={12} max={76} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Mover el corte entre lo que ve una persona y lo que lee una IA" />
      </div>
      <figcaption>
        <span>Lo que ve una persona</span>
        <span>Lo que lee una IA</span>
      </figcaption>
    </figure>
  );
}
