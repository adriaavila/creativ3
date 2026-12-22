"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

type Web = { id: string; nombre: string; tipo: string; linea: string; src: string; href: string };

/** «Una buena mano»: las webs como cartas. Al llegar se reparten; la que señalas sube. */
export default function Abanico({ webs }: { webs: Web[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const medio = (webs.length - 1) / 2;
  const [i, setI] = useState(Math.floor(medio));
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => e?.isIntersecting && (setAbierta(true), o.disconnect()), { threshold: 0.3 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const w = webs[i]!;
  return (
    <div className="bm-mano">
      <ul ref={ref} className="bm-cartas" data-abierta={abierta || undefined}>
        {webs.map((c, n) => (
          <li key={c.id} style={{ "--k": n - medio, "--a": Math.abs(n - medio), "--n": n } as CSSProperties} data-arriba={n === i || undefined}>
            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" onPointerEnter={() => setI(n)} onFocus={() => setI(n)}>
              <Image src={c.src} alt={`${c.nombre}: ${c.linea}`} width={880} height={550} sizes="(max-width: 760px) 78vw, 440px" />
              <span className="bm-carta-pie">
                <b>{c.nombre}</b>
                <span>{c.tipo}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="bm-mano-pie" aria-hidden="true">
        <b>{w.nombre}</b>
        <span>{w.linea}</span>
      </p>
    </div>
  );
}
