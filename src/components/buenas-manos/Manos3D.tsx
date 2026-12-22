"use client";

import { useEffect, useRef } from "react";
import type { App, Escena } from "./escena";

/**
 * El escenario fijo de la portada. Las secciones pasan por encima con scroll normal; aquí solo se
 * mira cuál está en el centro y se le pide a las manos que giren el celular hasta esa app.
 *
 * Sin WebGL, con ahorro de datos o con movimiento reducido no se carga nada: la página se queda en
 * su versión quieta, con la foto de cada pantalla en su sección.
 */
export default function Manos3D({ apps, espalda, pista }: { apps: App[]; espalda: string; pista: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const raiz = document.getElementById(pista);
    if (!canvas || !raiz) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const red = (navigator as { connection?: { saveData?: boolean } }).connection;
    const parar = () => void (raiz.dataset.modo = "quieto");
    if (quieto.matches || red?.saveData) return parar();

    let escena: Escena | null = null;
    let vivo = true;
    let raf = 0;
    let antes = 0;
    let ultimo = performance.now();
    let cerca = true;
    const secciones = [...raiz.querySelectorAll<HTMLElement>("[data-panel]")];

    const cuadro = (ahora: number) => {
      raf = 0;
      if (!escena || !vivo) return;
      const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 1 / 60);
      antes = ahora;
      // Las manos respiran unos segundos después del último gesto y luego descansan.
      const pasado = (ahora - ultimo) / 1000;
      escena.vivir(Math.max(0, Math.min(1, (7 - pasado) / 2)));
      const energia = escena.cuadro(dt);
      const [r, g, b] = escena.color();
      raiz.style.setProperty("--luz", `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`);
      if (cerca && !document.hidden && (energia > 0.05 || pasado < 7.5)) raf = requestAnimationFrame(cuadro);
      else antes = 0;
    };
    const despierta = () => {
      ultimo = performance.now();
      if (!raf && escena && cerca && !document.hidden) raf = requestAnimationFrame(cuadro);
    };
    const mirar = () => {
      const alto = window.innerHeight;
      let mejor = 0;
      let d = Infinity;
      secciones.forEach((s, i) => {
        const caja = s.getBoundingClientRect();
        const centro = Math.abs((caja.top + caja.bottom) / 2 - alto / 2);
        if (centro < d) {
          d = centro;
          mejor = i;
        }
      });
      secciones.forEach((s, i) => s.toggleAttribute("data-activo", i === mejor));
      // La portada y la primera app comparten pantalla: el celular ya cae mostrando a Rei.
      escena?.ir(Math.max(0, mejor - 1));
      const caja = raiz.getBoundingClientRect();
      cerca = caja.bottom > 0 && caja.top < alto;
      despierta();
    };
    const apunta = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      escena?.apuntar((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      despierta();
    };
    const perdido = (e: Event) => {
      e.preventDefault();
      vivo = false;
      parar();
    };

    const arrancar = async () => {
      const { crearEscena } = await import("./escena");
      const bajo = window.scrollY > window.innerHeight * 0.5;
      const e = await crearEscena(canvas, { base: "/hero/3d", apps, espalda, entrada: !bajo });
      if (!vivo) return e.soltar();
      escena = e;
      raiz.dataset.modo = "vivo";
      window.addEventListener("scroll", mirar, { passive: true });
      window.addEventListener("resize", mirar);
      window.addEventListener("pointermove", apunta, { passive: true });
      document.addEventListener("visibilitychange", despierta);
      canvas.addEventListener("webglcontextlost", perdido);
      mirar();
    };
    arrancar().catch(parar);

    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", mirar);
      window.removeEventListener("resize", mirar);
      window.removeEventListener("pointermove", apunta);
      document.removeEventListener("visibilitychange", despierta);
      canvas.removeEventListener("webglcontextlost", perdido);
    };
  }, [apps, espalda, pista]);

  return (
    <div className="bm-riel" aria-hidden="true">
      <div className="bm-escenario">
        <div className="bm-halo" />
        <canvas ref={ref} className="bm-lienzo" />
      </div>
    </div>
  );
}
