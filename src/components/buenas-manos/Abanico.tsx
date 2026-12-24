"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

type Carta = { id: string; nombre: string; tipo: string; vive: string; deja: string; src: string; href: string };

/** «Una buena mano»: las experiencias como cartas. Al llegar se reparten; la que señalas sube y cuenta qué se vive y qué deja. */
export default function Abanico({ cartas, llega, negocio }: { cartas: Carta[]; llega: string; negocio: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const medio = (cartas.length - 1) / 2;
  const [i, setI] = useState(Math.floor(medio));
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => e?.isIntersecting && (setAbierta(true), o.disconnect()), { threshold: 0.3 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const w = cartas[i]!;
  return (
    <div className="bm-mano">
      <ul ref={ref} className="bm-cartas" data-abierta={abierta || undefined}>
        {cartas.map((c, n) => (
          <li key={c.id} style={{ "--k": n - medio, "--a": Math.abs(n - medio), "--n": n } as CSSProperties} data-arriba={n === i || undefined}>
            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" onPointerEnter={() => setI(n)} onFocus={() => setI(n)}>
              <Image src={c.src} alt={`${c.nombre}, ${c.tipo}`} width={880} height={550} sizes="(max-width: 760px) 78vw, 440px" />
              <span className="bm-carta-pie">
                <b>{c.nombre}</b>
                <span>{c.vive}</span>
                <span>{c.deja}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="bm-mano-pie" aria-live="polite">
        <p>
          <span>{llega}</span>
          {w.vive}
        </p>
        <p className="bm-mano-nombre">
          <b>{w.nombre}</b>
          <span>{w.tipo}</span>
        </p>
        <p>
          <span>{negocio}</span>
          {w.deja}
        </p>
      </div>
    </div>
  );
}
