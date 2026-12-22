import { CEL } from "./celular";

/**
 * «Con IA, sin levantar el lápiz»: una sola línea que sale del punto del logo, dibuja los cuatro pasos
 * y termina siendo el borde del celular. Puro, sin DOM: recibe el tamaño de la pantalla y devuelve
 * puntos. Una línea continua de verdad: ningún tramo empieza lejos de donde terminó el anterior.
 */
export type Marco = {
  w: number;
  h: number;
  /** Pantalla angosta: las manos entran en diagonal. */
  alto: boolean;
  /** El logo entre las yemas. */
  logo: { x: number; y: number; escala: number };
  cel: { x: number; y: number; mm: number };
  /** El renglón sobre el que escribe el lápiz, la talla del dibujo y la distancia entre pasos. */
  base: number;
  talla: number;
  salto: number;
};

export function marco(w: number, h: number): Marco {
  const alto = w < 760;
  const mm = alto ? Math.min((w * 0.44) / CEL.w, (h * 0.46) / CEL.h) : Math.min((h * 0.66) / CEL.h, (w * 0.22) / CEL.w);
  return {
    w,
    h,
    alto,
    logo: { x: w / 2, y: h * (alto ? 0.545 : 0.535), escala: alto ? 0.78 : Math.min(1.25, Math.max(0.95, w / 1300)) },
    cel: { x: w / 2, y: h * (alto ? 0.66 : 0.555), mm },
    base: h * (alto ? 0.61 : 0.67),
    talla: alto ? Math.min((w * 0.66) / 210, (h * 0.24) / 140) : Math.min((h * 0.3) / 140, (w * 0.3) / 210),
    salto: alto ? w * 0.98 : Math.max(560, w * 0.48),
  };
}

type P = [number, number];
/** Aplana comandos absolutos L H V Q C a puntos separados unos 5 px. */
function aplana(d: string, desde: P, a: (x: number, y: number) => P): P[] {
  const out: P[] = [];
  let [x, y] = desde; // en unidades del dibujo
  for (const [, c, resto] of d.matchAll(/([LHVQC])([^LHVQC]*)/g)) {
    const n = (resto!.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
    const t: P[] = c === "H" ? [[n[0]!, y]] : c === "V" ? [[x, n[0]!]] : Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2]!, n[i * 2 + 1]!] as P);
    const cuerda = [[x, y] as P, ...t].map(([px, py]) => a(px, py));
    const largo = cuerda.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - cuerda[i]![0], q[1] - cuerda[i]![1]), 0);
    const k = Math.max(1, Math.ceil(largo / 5));
    for (let i = 1; i <= k; i++) {
      let pts: P[] = [[x, y], ...t];
      while (pts.length > 1) pts = pts.slice(1).map((q, j) => [pts[j]![0] + (q[0] - pts[j]![0]) * (i / k), pts[j]![1] + (q[1] - pts[j]![1]) * (i / k)]);
      out.push(a(...pts[0]!));
    }
    [x, y] = t[t.length - 1]!;
  }
  return out;
}

/** Los dibujos, con el origen en el renglón, al centro. Entran por la izquierda y salen por la derecha. */
const E: P = [-125, 0];
const GLOBO =
  "C-100 0 -92 -10 -92 -34 V-112 Q-92 -140 -64 -140 H64 Q92 -140 92 -112 V-62 Q92 -34 64 -34 H-16 L-54 0 L-48 -34 H-64 Q-92 -34 -92 -62 " +
  "C-92 -92 -66 -104 -56 -87 C-46 -70 -36 -70 -28 -87 C-20 -104 -10 -104 -2 -87 C6 -70 16 -70 24 -87 C32 -104 44 -104 52 -87 C64 -62 70 0 125 0";
const VENTANA =
  "C-112 0 -104 -8 -104 -24 V-118 Q-104 -140 -82 -140 H82 Q104 -140 104 -118 V-112 H-104 H104 V-22 Q104 0 82 0 H-82 Q-104 0 -104 -22 V-70 C-104 -92 -96 -90 -80 -90 H-8 V-24 H-80 V-90 H82 L22 -72 H82 " +
  "L82 -50 H22 V-24 H82 V-50 C96 -50 92 0 125 0";
const CODIGO = "C-84 0 -60 -86 -24 -84 L-44 -66 L-24 -48 L-10 -40 L10 -92 L24 -84 L44 -66 L24 -48 C44 -26 96 -32 96 -66";
const REVISA = "C-90 0 -40 0 0 0";
const VISTO = "C-66 -86 -50 -86 -36 -72 L-8 -42 L66 -136 C88 -160 92 0 125 0";

/** Cuánto scroll se lleva cada tramo. `sale` incluye la espera: la mano va a buscar el punto. */
export const TRAMOS = [["sale", 0.8], ["paso", 1], ["va", 0.42], ["paso", 1.1], ["va", 0.62], ["paso", 1.15], ["va", 0.62], ["paso", 0.9], ["va", 0.42], ["cel", 1.15]] as const;
const TOTAL = TRAMOS.reduce((s, [, n]) => s + n, 0);
export const ESPERA = 0.42;

export type Trazo = { x: Float32Array; y: Float32Array; /** índice del último punto de cada tramo */ corte: number[] };

export function trazar(m: Marco): Trazo {
  const pts: P[] = [[m.logo.x + 16.97 * m.logo.escala, m.logo.y + 16.97 * m.logo.escala]];
  const corte: number[] = [];
  const fin = () => pts[pts.length - 1]!;
  const cierra = () => void corte.push(pts.length - 1);
  const centro = (k: number) => m.w / 2 + k * m.salto;
  const en = (k: number) => (x: number, y: number): P => [centro(k) + x * m.talla, m.base + y * m.talla];
  /** Una curva suave de donde esté el lápiz hasta q, llegando en horizontal. */
  const llega = (q: P, caida = 0) => {
    const [x, y] = fin();
    const d = (q[0] - x) * 0.45;
    pts.push(...aplana(`C${x + d} ${y + caida} ${q[0] - d} ${q[1] + caida * 0.3} ${q[0]} ${q[1]}`, [x, y], (a, b) => [a, b]));
  };
  const gira = (k: number, n: number, f: (t: number) => P) => {
    for (let i = 1; i <= n; i++) pts.push(en(k)(...f(i / n)));
  };

  llega(en(1)(...E), 40);
  cierra();
  pts.push(...aplana(GLOBO, E, en(1)));
  cierra();
  llega(en(2)(...E), 22);
  cierra();
  pts.push(...aplana(VENTANA, E, en(2)));
  cierra();
  llega(en(3)(...E), 22);
  cierra();
  pts.push(...aplana(CODIGO, E, en(3)));
  // Tres vueltas y media alrededor del código: los agentes trabajando.
  gira(3, 260, (t) => {
    const a = -t * 7 * Math.PI;
    const g = (t * 7 * Math.PI) / 6;
    return [96 * Math.cos(a) * Math.cos(g) - 46 * Math.sin(a) * Math.sin(g), -66 + 96 * Math.cos(a) * Math.sin(g) + 46 * Math.sin(a) * Math.cos(g)];
  });
  cierra();
  llega(en(4)(...E), 22);
  cierra();
  pts.push(...aplana(REVISA, E, en(4)));
  gira(4, 150, (t) => [70 * Math.cos(Math.PI / 2 - t * 3.5 * Math.PI), -70 + 70 * Math.sin(Math.PI / 2 - t * 3.5 * Math.PI)]);
  pts.push(...aplana(VISTO, [-70, -70], en(4)));
  cierra();
  // El último trazo es el celular: entra por el canto izquierdo, donde lo va a sostener la mano.
  const [X, mm] = [centro(5), m.cel.mm];
  const [a, b, r] = [(CEL.w / 2) * mm, (CEL.h / 2) * mm, CEL.r * mm];
  llega([X - a, m.cel.y], 0);
  cierra();
  const cel = (x: number, y: number): P => [X + x, m.cel.y + y];
  pts.push(...aplana(`V${-b + r} Q${-a} ${-b} ${-a + r} ${-b} H${a - r} Q${a} ${-b} ${a} ${-b + r} V${b - r} Q${a} ${b} ${a - r} ${b} H${-a + r} Q${-a} ${b} ${-a} ${b - r} V0`, [-a, 0], cel));
  cierra();
  return { x: Float32Array.from(pts, (q) => q[0]), y: Float32Array.from(pts, (q) => q[1]), corte };
}

const suave = (t: number) => ((t = Math.min(1, Math.max(0, t))), t * t * (3 - 2 * t));
export type Punta = { tramo: number; /** avance dentro del tramo */ t: number; /** punto del trazo, con decimales */ i: number; x: number; y: number; camara: number };

/** Dónde está el lápiz con el scroll en p (0 a 1). */
export function punta(T: Trazo, m: Marco, p: number): Punta {
  let q = Math.min(1, Math.max(0, p)) * TOTAL;
  let k = 0;
  while (k < TRAMOS.length - 1 && q > TRAMOS[k]![1]) q -= TRAMOS[k++]![1];
  const t = Math.min(1, q / TRAMOS[k]![1]);
  const avance = k ? t : Math.max(0, (t - ESPERA) / (1 - ESPERA));
  const de = k ? T.corte[k - 1]! : 0;
  const i = de + (T.corte[k]! - de) * avance;
  const j = Math.min(T.x.length - 2, Math.floor(i));
  const f = i - j;
  const paso = Math.ceil(k / 2); // cuántos dibujos quedaron atrás
  const camara = k % 2 ? paso : k === 0 ? suave((t - ESPERA) / (1 - ESPERA)) : k / 2 + suave(t);
  return { tramo: k, t, i, x: T.x[j]! + (T.x[j + 1]! - T.x[j]!) * f, y: T.y[j]! + (T.y[j + 1]! - T.y[j]!) * f, camara: camara * m.salto };
}
