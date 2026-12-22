"use client";

import { useEffect, useState } from "react";
import Manos3D from "@/components/buenas-manos/Manos3D";

/**
 * Las manos 3D de la portada nueva (las de «buenas manos»), de fondo en la
 * portada del producto y con poca opacidad. Sin apps: solo el símbolo de allok
 * atajado entre los dos índices.
 *
 * Para que la página arranque rápido, la escena no se pide hasta que el
 * navegador termina de cargar y queda libre: el título y los botones (lo que
 * mide el LCP) llegan primero. Sin WebGL, con ahorro de datos o con movimiento
 * reducido, Manos3D deja la portada quieta y aquí no se muestra nada.
 */
export default function HeroManos({ pista }: { pista: string }) {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const go = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setListo(true), { timeout: 2500 });
      else timer = window.setTimeout(() => setListo(true), 300);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="pd-hero-manos" aria-hidden="true">
      {listo ? <Manos3D apps={SIN_APPS} espalda="/hero/3d/espalda-allok.webp" pista={pista} /> : null}
    </div>
  );
}

const SIN_APPS: [] = [];
