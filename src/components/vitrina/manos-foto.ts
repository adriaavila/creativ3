import { RESPUESTA } from "./manos-trazo";

// «Te toca», photographed. The sketch (ManosTrazo with `fotos`) carries one
// photograph per hand, and CSS still closes the pair and draws the mark
// (site/20-manos.src.css). This adds what makes them two hands instead of two
// pictures: each one rides a spring, so it arrives with weight, plays while
// it waits, recoils when the gap closes, and can be interrupted at any frame.
// The human hand moves like a hand (a loose spring, and it follows a mouse);
// the machine moves like a machine (a stiff spring whose target only changes
// every 110 ms, so it travels in steps) and copies the human a beat late.
// Light does the rest: live arcs between the fingertips and the mark here,
// the signal through each arm and the glow on the skin and the metal in CSS.
// CSS closes the hands on its own clock, so everything here is timed by real
// time, never by frames: on a phone that draws 20 a second the jolt still
// lands as the gap closes. Frames are asked for only while something moves.

export type EstadoFoto = "espera" | "respondiendo" | "cerrado";
export type Foto = { poner(estado: EstadoFoto): void; destruir(): void };

type P = [number, number];
/** A hand on its springs: u is how far it has pulled back along its arm (sketch units), r its swing about the elbow (degrees, down is positive). */
type Mano = { u: number; vu: number; r: number; vr: number; tu: number; tr: number };

/** The elbow, in sketch units behind the fingertip: what a forearm swings about. */
const CODO = 1500;
/** Where the hands come in from, behind their resting place. */
const ENTRADA = 520;
/** The machine reads its orders this often, in ms: between two readings it holds its target. */
const PASO = 110;
/** How late the machine copies what the visitor's mouse made the human do, in ms. */
const ECO = 280;
/** The springs take time in steps this long, in s, so they land in the same place at any frame rate. */
const TIC = 1 / 120;

// The game while they wait, in ms from its start, as [from, to, u, r]. It
// starts 1 s after the photographs show and fits inside the 2.4 s wait: the
// human pokes; the machine flinches, leans in to look, pokes back too hard;
// the human waves; the machine waves, late.
type Tramo = readonly [number, number, number, number];
const JUEGO = 4200;
const JUEGO_HUMANA: Tramo[] = [
  [0, 240, -84, -0.4],
  [1150, 1320, 0, 1.5],
  [1320, 1500, 0, -1.1],
];
const JUEGO_MAQUINA: Tramo[] = [
  [260, 600, 62, -0.5],
  [600, 1000, -30, 0.2],
  [1000, 1240, -92, 0],
  [1240, 1460, -14, 0],
  [1520, 1720, 0, 1.5],
  [1720, 1900, 0, -1.1],
];
const tramo = (tabla: Tramo[], k: number) => tabla.find(([a, b]) => k >= a && k < b);

/**
 * Loads the photographs the sketch names (data-src) and only then gives them
 * to the page, decoded, so they never show half arrived. Rejects when there
 * are none or one fails: the caller keeps the drawn hands.
 */
export function cargarFotos(el: HTMLElement): Promise<void> {
  const imagenes = [...el.querySelectorAll<SVGImageElement>("image[data-src]")];
  // On the narrow strip (the phone's, site/20-manos.src.css) a hand is under 300 px wide: it gets the 768 px cut, under half the bytes.
  const chica = el.clientWidth < 760;
  const url = (i: SVGImageElement) => (chica ? i.dataset.src?.replace(".webp", "-768.webp") : i.dataset.src) ?? "";
  const fuentes = [...new Set(imagenes.map(url))].filter(Boolean);
  if (!fuentes.length) return Promise.reject(new Error("sin fotos"));
  return Promise.all(
    fuentes.map((src) => {
      const img = new Image();
      img.src = src;
      return img.decode();
    }),
  ).then(() => imagenes.forEach((i) => i.setAttribute("href", url(i))));
}

/** A bolt from a to b: the midpoint pushed sideways, three times over. */
function rayo(a: P, b: P, amplitud: number): string {
  let pts: P[] = [a, b];
  for (let n = 0; n < 3; n++) {
    const sig: P[] = [pts[0]!];
    for (let i = 0; i < pts.length - 1; i++) {
      const [p, q] = [pts[i]!, pts[i + 1]!];
      const d = (Math.random() - 0.5) * amplitud;
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      sig.push([(p[0] + q[0]) / 2 - ((q[1] - p[1]) / L) * d, (p[1] + q[1]) / 2 + ((q[0] - p[0]) / L) * d], q);
    }
    pts = sig;
    amplitud *= 0.55;
  }
  return "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
}

/** Takes over the photographs inside `el` (the strip). `inicial` is where the piece already is. */
export function montarFoto(el: HTMLElement, inicial: EstadoFoto): Foto {
  const grupos = (mano: string) => [...el.querySelectorAll<SVGGElement>(`.foto-mano[data-mano="${mano}"]`)];
  const humanas = grupos("humana");
  const maquinas = grupos("maquina");
  const nums = (s?: string) => (s ?? "0 0").split(" ").map(Number) as P;
  const magias = [...el.querySelectorAll<SVGGElement>(".trazo-magia")].map((g) => ({
    h: nums(g.dataset.h),
    m: nums(g.dataset.m),
    R: Number(g.dataset.r ?? 60),
    rayos: [...g.querySelectorAll<SVGPathElement>(".magia-rayo")],
  }));
  // Reduced motion: the photographs stand where CSS puts them, still.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return { poner() {}, destruir() {} };

  const mano = (): Mano => ({ u: ENTRADA, vu: 0, r: 0, vr: 0, tu: 0, tr: 0 });
  const h = mano();
  const m = mano();
  let estado = inicial;
  let raf = 0;
  let antes = 0;
  let reloj = 0; // ms on screen since the photographs showed: off screen it stops, and the game with it
  let inicio = -1; // when the answer began (performance.now), or -1
  let golpes = 0; // the recoils already given: when the gap closes, when the dot lands
  let lectura = -PASO;
  let chispa = 0;
  let fase = 0; // the arcs' moment within the answer, 0 when there are none
  let visible = true;
  let raton: { x: number; y: number } | null = null;
  const eco: { t: number; u: number; r: number }[] = [];

  const paso = (o: Mano, k: number, c: number, dt: number) => {
    o.vu += (k * (o.tu - o.u) - c * o.vu) * dt;
    o.u += o.vu * dt;
    o.vr += (k * (o.tr - o.r) - c * o.vr) * dt;
    o.r += o.vr * dt;
  };
  const quieta = (o: Mano) => Math.abs(o.u - o.tu) < 0.15 && Math.abs(o.vu) < 0.5 && Math.abs(o.r - o.tr) < 0.004 && Math.abs(o.vr) < 0.02;
  // lado: -1 the human (its arm runs to the left of its fingertip), 1 the machine.
  const mover = (gs: SVGGElement[], o: Mano, lado: number) => {
    const t = `translate(${(lado * o.u).toFixed(2)} 0) rotate(${(-lado * o.r).toFixed(3)} ${lado * CODO} 0)`;
    for (const g of gs) g.setAttribute("transform", t);
  };
  const apagarRayos = () => magias.forEach((g) => g.rayos.forEach((r) => r.removeAttribute("d")));
  const encenderRayos = (fuerza: number) => {
    for (const g of magias) {
      for (const lado of ["h", "m"] as const) {
        const punta = g[lado];
        // Each bolt lands somewhere on the mark's ring, on the side its fingertip faces.
        const hacia = Math.atan2(punta[1], punta[0]) + (Math.random() - 0.5) * 1.6;
        const fin: P = [Math.cos(hacia) * g.R, Math.sin(hacia) * g.R];
        const largo = Math.hypot(punta[0] - fin[0], punta[1] - fin[1]);
        const a = rayo(punta, fin, largo * 0.5 * fuerza);
        const b = rayo(punta, [-fin[1] * 0.6, fin[0] * 0.6], largo * 0.8 * fuerza);
        for (const r of g.rayos) if (r.dataset.lado === lado) r.setAttribute("d", r.dataset.tipo === "b" ? b : a);
      }
    }
  };

  const cuadro = (ahora: number) => {
    raf = 0;
    // Real time, whatever the frame rate; only a long gap (the tab left and come back to) is not played back.
    const real = Math.min(250, ahora - antes);
    antes = ahora;
    reloj += real;
    let hu = 0;
    let hr = 0;
    let mu = 0;
    let mr = 0;

    if (estado === "espera") {
      if (reloj > 1000) {
        const k = (reloj - 1000) % JUEGO;
        const th = tramo(JUEGO_HUMANA, k);
        const tm = tramo(JUEGO_MAQUINA, k);
        if (th) [, , hu, hr] = th;
        if (tm) [, , mu, mr] = tm;
      }
      // The human hand is never quite still; the machine is, until it moves.
      hu += Math.sin(reloj * 0.0016) * 7;
      hr += Math.sin(reloj * 0.0011 + 1) * 0.16;
      // A mouse leads the human hand, and the machine does the same 280 ms later.
      const pu = raton ? -raton.x * 48 : 0;
      const pr = raton ? raton.y * 1.4 : 0;
      eco.push({ t: reloj, u: pu, r: pr });
      while (eco.length > 1 && eco[1]!.t <= reloj - ECO) eco.shift();
      hu += pu;
      hr += pr;
      mu += eco[0]!.u * 0.8;
      mr += eco[0]!.r * 0.9;
    } else if (inicio >= 0) {
      const s = (ahora - inicio) / 1000;
      // Anticipation: the human hand draws back a hair before it reaches.
      if (s < 0.14) hu = 44;
      // The gap closes: both hands take the jolt. The dot lands: a smaller one.
      if (golpes === 0 && s >= RESPUESTA.travel[1]) {
        golpes = 1;
        h.vu += 620;
        m.vu += 520;
        h.vr -= 8;
        m.vr += 6;
      }
      if (golpes === 1 && s >= RESPUESTA.dot[0]) {
        golpes = 2;
        h.vu += 170;
        m.vu += 150;
      }
      // Arcs while the mark draws, redrawn every 45 ms: steady as the gap closes (1), then breaking up (2), and
      // whole once more as the dot lands (3).
      const [a0, a1] = RESPUESTA.arc;
      const f = s < a0 || s >= a1 + 0.12 ? 0 : s < a0 + 0.2 ? 1 : s < a1 - 0.02 ? 2 : 3;
      if (f && (f !== fase || ahora - chispa > 45)) {
        chispa = ahora;
        if (f !== 2 || Math.random() < 0.7 - (s - a0)) encenderRayos(f === 1 ? 1 : 0.7);
        else apagarRayos();
      } else if (!f && fase) apagarRayos();
      fase = f;
      if (s > RESPUESTA.end) inicio = -1;
    }

    h.tu = hu;
    h.tr = hr;
    if (reloj - lectura >= PASO || estado !== "espera") {
      lectura = reloj;
      m.tu = mu;
      m.tr = mr;
    }
    for (let resta = real / 1000; resta > 1e-4; resta -= TIC) {
      const dt = Math.min(resta, TIC);
      paso(h, 170, 18, dt);
      paso(m, 260, 30, dt);
    }
    mover(humanas, h, -1);
    mover(maquinas, m, 1);

    if (estado === "espera" ? visible : inicio >= 0 || !quieta(h) || !quieta(m)) pedir();
  };
  function pedir() {
    if (raf) return;
    raf = requestAnimationFrame((t) => {
      if (!antes) antes = t - 16;
      cuadro(t);
    });
  }

  const alMover = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || estado !== "espera") return;
    raton = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
  };
  document.addEventListener("pointermove", alMover, { passive: true });
  const vista = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    if (visible) pedir();
  });
  vista.observe(el);

  mover(humanas, h, -1);
  mover(maquinas, m, 1);
  pedir();

  return {
    poner(e) {
      if (e === estado) return;
      if (e === "respondiendo") {
        inicio = performance.now();
        golpes = 0;
      }
      estado = e;
      pedir();
    },
    destruir() {
      cancelAnimationFrame(raf);
      vista.disconnect();
      document.removeEventListener("pointermove", alMover);
      apagarRayos();
      for (const g of [...humanas, ...maquinas]) g.removeAttribute("transform");
    },
  };
}
