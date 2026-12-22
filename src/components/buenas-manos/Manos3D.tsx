"use client";

import { useEffect, useRef } from "react";
import type { App, Escena } from "./escena";

/**
 * El escenario fijo de la portada. Las secciones pasan por encima con scroll normal; aquí solo se
 * mira cuál está en el centro y cuánto del dibujo se ha recorrido, y se le pide eso a las manos.
 *
 * Sin WebGL, con ahorro de datos o con movimiento reducido no se carga nada: la página se queda en
 * su versión quieta, con la foto de cada pantalla en su sección.
 */
type Props = {
  apps: App[];
  espalda: string;
  /** El id del contenedor: sus secciones `[data-panel]` son las apps y `[data-lapiz]`, el dibujo. */
  pista: string;
  /** El cierre de la página: espera a que se vea para cargar, y las manos van grandes, de fondo. */
  pie?: boolean;
};

/** Quien quiera una descarga de rayos la pide con este evento sobre la pista. */
export const DESCARGA = "bm-descarga";

/** `#1f4bff` a [0..1]: el color de acento vive en el CSS. */
function acento(el: HTMLElement): [number, number, number] {
  const n = parseInt(getComputedStyle(el).getPropertyValue("--acento").trim().slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function Manos3D({ apps, espalda, pista, pie = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const raiz = document.getElementById(pista);
    if (!canvas || !raiz) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const red = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const parar = () => void (raiz.dataset.modo = "quieto");
    if (quieto.matches || red?.saveData) return parar();

    let escena: Escena | null = null;
    let vivo = true;
    let raf = 0;
    let antes = 0;
    let ultimo = performance.now();
    let cerca = true;
    const paneles = [...raiz.querySelectorAll<HTMLElement>("[data-panel]")];
    const lapiz = raiz.querySelector<HTMLElement>("[data-lapiz]");
    const pasos = lapiz?.querySelector<HTMLElement>("[data-pasos]");

    const cuadro = (ahora: number) => {
      raf = 0;
      if (!escena || !vivo) return;
      const pasado = (ahora - ultimo) / 1000;
      const sigue = cerca && !document.hidden;
      // Quietas y con los rayos encendidos alcanza con la mitad de los cuadros.
      if (pasado > 7.5 && antes && ahora - antes < 30 && sigue) return void (raf = requestAnimationFrame(cuadro));
      const dt = Math.min(0.05, antes ? (ahora - antes) / 1000 : 1 / 60);
      antes = ahora;
      escena.vivir(Math.max(escena.encendida() ? 0.5 : 0, Math.min(1, (7 - pasado) / 2)));
      const energia = escena.cuadro(dt);
      const [r, g, b] = escena.color();
      raiz.style.setProperty("--luz", `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`);
      if (lapiz && pasos) {
        const l = escena.lapiz();
        pasos.style.transform = `translate3d(${(-l.camara).toFixed(1)}px,0,0)`;
        const n = `${Math.min(4, Math.ceil((l.tramo + (l.tramo % 2 ? 0 : l.t > 0.55 ? 1 : 0)) / 2))}`;
        if (lapiz.dataset.paso !== n) lapiz.dataset.paso = n;
        lapiz.toggleAttribute("data-cierra", l.tramo === 9 && l.t > 0.12);
      }
      if (sigue && (energia > 0.05 || pasado < 7.5 || escena.encendida())) raf = requestAnimationFrame(cuadro);
      else antes = 0;
    };
    const despierta = () => {
      ultimo = performance.now();
      if (!raf && escena && cerca && !document.hidden) raf = requestAnimationFrame(cuadro);
    };
    const mirar = () => {
      const alto = window.innerHeight;
      // Manda el último panel que ya pasó la mitad de la pantalla.
      let activo = 0;
      paneles.forEach((s, i) => s.getBoundingClientRect().top <= alto / 2 && (activo = i));
      let p = apps.length ? 1 : 0; // sin apps no hay dibujo que recorrer: solo el símbolo
      if (lapiz) {
        const c = lapiz.getBoundingClientRect();
        const antesala = alto * 0.35;
        p = Math.min(1, Math.max(0, (antesala - c.top) / (c.height - alto + antesala)));
        lapiz.toggleAttribute("data-entra", c.top < alto * 0.3);
        lapiz.style.setProperty("--salto", `${escena?.lapiz().salto ?? 0}px`);
      }
      paneles.forEach((s, i) => s.toggleAttribute("data-activo", i === activo));
      escena?.dibujar(p);
      // Panel 0 = el símbolo, panel 1 = el dibujo. Con la línea terminada ya aparece la primera app.
      escena?.ir(lapiz ? Math.max(activo - 1, p >= 0.999 ? 1 : 0) : 0);
      const caja = raiz.getBoundingClientRect();
      cerca = caja.bottom > 0 && caja.top < alto;
      despierta();
    };
    const apunta = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      escena?.apuntar((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      despierta();
    };
    const toca = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, input, label")) return;
      if (Math.abs(e.clientX - window.innerWidth / 2) > Math.min(220, window.innerWidth * 0.3)) return;
      escena?.girar();
      despierta();
    };
    const descarga = (e: Event) => {
      escena?.descarga((e as CustomEvent<number>).detail || 1.8);
      despierta();
    };
    const perdido = (e: Event) => {
      e.preventDefault();
      vivo = false;
      parar();
    };

    const arrancar = async () => {
      const { crearEscena } = await import("./escena");
      const bajo = !pie && window.scrollY > window.innerHeight * 0.5;
      const e = await crearEscena(canvas, { base: "/hero/manos", apps, espalda, punto: acento(raiz), entrada: !bajo, pie });
      if (!vivo) return e.soltar();
      escena = e;
      raiz.dataset.modo = "vivo";
      window.addEventListener("scroll", mirar, { passive: true });
      window.addEventListener("resize", mirar);
      window.addEventListener("pointermove", apunta, { passive: true });
      raiz.addEventListener("click", toca);
      raiz.addEventListener(DESCARGA, descarga);
      document.addEventListener("visibilitychange", despierta);
      canvas.addEventListener("webglcontextlost", perdido);
      mirar();
      void e.apps().then(despierta, () => undefined);
      // Las fotos grandes llegan después, sin frenar la entrada, y no en redes lentas.
      if (!/2g|3g/.test(red?.effectiveType ?? "")) window.setTimeout(() => vivo && e.afinar().then(despierta, () => undefined), 1400);
    };
    let mira: IntersectionObserver | undefined;
    if (pie) {
      mira = new IntersectionObserver(([x]) => {
        if (!x?.isIntersecting) return;
        mira?.disconnect();
        arrancar().catch(parar);
      }, { rootMargin: "0px 0px -20% 0px" });
      mira.observe(raiz);
    } else arrancar().catch(parar);

    return () => {
      vivo = false;
      mira?.disconnect();
      escena?.soltar();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", mirar);
      window.removeEventListener("resize", mirar);
      window.removeEventListener("pointermove", apunta);
      raiz.removeEventListener("click", toca);
      raiz.removeEventListener(DESCARGA, descarga);
      document.removeEventListener("visibilitychange", despierta);
      canvas.removeEventListener("webglcontextlost", perdido);
    };
  }, [apps, espalda, pista, pie]);

  return (
    <div className="bm-riel" aria-hidden="true">
      <div className="bm-escenario">
        <div className="bm-halo" />
        <canvas ref={ref} className="bm-lienzo" />
      </div>
    </div>
  );
}
