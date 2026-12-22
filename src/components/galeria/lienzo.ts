/**
 * Colgar una obra: el lienzo, su tamaño, su reloj y el tacto. Cada obra solo dice cómo se pinta y qué hace
 * cuando la tocan. El reloj se duerme cuando nada se mueve, cuando no se ve o cuando la pestaña se va.
 */
export type Toque = { x: number; y: number; fase: "baja" | "mueve" | "sube" | "pasa" | "sale" };
export type Obra = {
  mide(w: number, h: number): void;
  /** Un cuadro. Devuelve `true` mientras le quede algo por mover. */
  cuadro(dt: number, t: number): boolean;
  toca?(p: Toque): void;
  /** `true` si usó la tecla. */
  tecla?(k: string): boolean;
  /** La primera vez que alguien la ve: un gesto solo, para que se note que se toca. */
  saluda?(): void;
};
export type Montar = (pen: CanvasRenderingContext2D, o: { quieto: boolean; idioma: "es" | "en"; /** Algo llegó tarde (una foto): hay que pintar otra vez. */ avisa(): void }) => Obra;

export function colgar(lienzo: HTMLCanvasElement, montar: Montar, idioma: "es" | "en"): () => void {
  const pen = lienzo.getContext("2d");
  if (!pen) return () => {};
  const calma = matchMedia("(prefers-reduced-motion: reduce)");
  const cuelga = () => montar(pen, { quieto: calma.matches, idioma, avisa: () => despierta() });
  let [raf, antes, t] = [0, 0, 0];
  let [visible, saludo] = [false, false];
  let obra = cuelga();

  const cuadro = (ahora: number) => {
    const dt = Math.min(0.05, (ahora - antes) / 1000);
    antes = ahora;
    t += dt;
    raf = obra.cuadro(dt, t) && visible && !document.hidden ? requestAnimationFrame(cuadro) : 0;
  };
  const despierta = () => {
    if (raf || !visible || document.hidden) return;
    antes = performance.now();
    raf = requestAnimationFrame(cuadro);
  };
  const mide = () => {
    const [w, h] = [lienzo.clientWidth, lienzo.clientHeight];
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio, 2);
    lienzo.width = Math.round(w * dpr);
    lienzo.height = Math.round(h * dpr);
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    obra.mide(w, h);
    obra.cuadro(0, t);
    despierta();
  };
  const punto = (fase: Toque["fase"]) => (e: PointerEvent) => {
    if (fase === "baja") lienzo.setPointerCapture(e.pointerId);
    // Con el ratón, pasar por encima ya cuenta; con el dedo, solo mientras toca.
    const f = fase === "mueve" && !e.buttons ? "pasa" : fase;
    const caja = lienzo.getBoundingClientRect();
    obra.toca?.({ x: (e.clientX - caja.left) / caja.width, y: (e.clientY - caja.top) / caja.height, fase: f });
    despierta();
  };
  const tecla = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || !obra.tecla?.(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    despierta();
  };
  const cambia = () => {
    obra = cuelga();
    mide();
  };

  const eventos = { pointerdown: punto("baja"), pointermove: punto("mueve"), pointerup: punto("sube"), pointercancel: punto("sube"), pointerleave: punto("sale") };
  for (const [n, f] of Object.entries(eventos)) lienzo.addEventListener(n, f as EventListener);
  lienzo.addEventListener("keydown", tecla);
  document.addEventListener("visibilitychange", despierta);
  calma.addEventListener("change", cambia);
  const talla = new ResizeObserver(mide);
  talla.observe(lienzo);
  const mira = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    if (visible && !saludo && e!.intersectionRatio > 0.5) {
      saludo = true;
      if (!calma.matches) obra.saluda?.();
    }
    despierta();
  }, { threshold: [0, 0.55] });
  mira.observe(lienzo);

  return () => {
    cancelAnimationFrame(raf);
    for (const [n, f] of Object.entries(eventos)) lienzo.removeEventListener(n, f as EventListener);
    lienzo.removeEventListener("keydown", tecla);
    document.removeEventListener("visibilitychange", despierta);
    calma.removeEventListener("change", cambia);
    talla.disconnect();
    mira.disconnect();
  };
}

/** Se acerca a `b` sin rebotar, igual de rápido a cualquier cantidad de cuadros por segundo. */
export const acerca = (a: number, b: number, dt: number, rapidez = 6) => b + (a - b) * Math.exp(-rapidez * dt);
