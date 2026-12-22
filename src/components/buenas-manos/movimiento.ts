/**
 * Cómo se mueven las manos. Puro, sin DOM: recibe tiempo y devuelve ángulos.
 *
 * La humana es un resorte flojo: cada dedo llega tarde y se pasa un poco. La máquina es un servo:
 * decide cada 70 ms, va a velocidad constante y arranca articulación por articulación.
 */
export type Resorte = { x: number; v: number };
export const resorte = (x = 0): Resorte => ({ x, v: 0 });
export function paso(r: Resorte, meta: number, k: number, c: number, dt: number) {
  r.v += (k * (meta - r.x) - c * r.v) * dt;
  r.x += r.v * dt;
}

export const DEDOS = ["base", "medio", "anular", "menique", "pulgar"] as const;
export type Dedo = (typeof DEDOS)[number];
const FALANGES: Record<Dedo, number> = { base: 3, medio: 3, anular: 3, menique: 2, pulgar: 2 };
/** Cuánto dobla cada falange cuando el dedo entero se cierra 1 radián. */
const REPARTO = [0.62, 0.55, 0.34];

export type Curvas = Record<Dedo, number>;
export const REPOSO: Curvas = { base: 0, medio: 0, anular: 0, menique: 0, pulgar: 0 };
/** Al llegar: los dedos abiertos, listos para atajar. */
export const ABIERTA: Curvas = { base: -0.16, medio: -0.42, anular: -0.36, menique: -0.3, pulgar: -0.2 };
/** Sosteniendo: el índice presiona y el resto acompaña. */
export const SOSTIENE: Curvas = { base: 0.1, medio: 0.05, anular: 0.08, menique: 0.1, pulgar: 0.05 };
/** El empujón que hace girar el celular. */
export const GIRO: Curvas = { base: 0.3, medio: -0.2, anular: -0.26, menique: -0.3, pulgar: 0.12 };

/** Señalando para dibujar: el índice estirado y los demás recogidos. */
export const DIBUJA: Curvas = { base: 0.03, medio: 0.2, anular: 0.24, menique: 0.22, pulgar: 0.16 };

const FLOJO: Record<Dedo, [number, number]> = { base: [210, 17], medio: [92, 7.4], anular: [74, 6.4], menique: [60, 5.6], pulgar: [120, 12] };

export class ManoViva {
  private dedos = Object.fromEntries(DEDOS.map((d) => [d, Array.from({ length: FALANGES[d] }, () => resorte())])) as Record<Dedo, Resorte[]>;
  private metas = Object.fromEntries(DEDOS.map((d) => [d, Array.from({ length: FALANGES[d] }, () => 0)])) as Record<Dedo, number[]>;
  private reloj = 0;
  private servo = 0;

  constructor(private readonly maquina: boolean) {}

  ir(c: Curvas) {
    for (const d of DEDOS) this.dedos[d].forEach((r, i) => (r.x = c[d] * REPARTO[i]!));
  }

  golpe(fuerza: number) {
    if (this.maquina) {
      for (const d of DEDOS) this.dedos[d].forEach((r, i) => (r.v += (fuerza * (d === "base" ? 0.5 : 0.8)) / (i + 1.4)));
      return;
    }
    DEDOS.forEach((d, n) => this.dedos[d].forEach((r, i) => (r.v += fuerza * (d === "base" ? 0.7 : 1 + n * 0.12) * (0.5 + i * 0.28))));
  }

  /** @returns energía que queda, para saber cuándo dejar de dibujar. */
  avanzar(c: Curvas, dt: number, t: number, vida: number) {
    let e = 0;
    this.reloj += dt;
    const decide = this.reloj - this.servo > 0.07;
    if (decide) this.servo = this.reloj;
    DEDOS.forEach((d, n) => {
      this.dedos[d].forEach((r, i) => {
        const respira = this.maquina ? 0 : vida * 0.035 * Math.sin(t * (0.9 + n * 0.13) + n * 1.7 + i * 0.5);
        const meta = (c[d] + respira) * REPARTO[i]!;
        if (this.maquina) {
          if (decide) this.metas[d][i] = Math.round(meta / 0.012) * 0.012;
          // cada articulación espera a la anterior
          const antes = i ? Math.abs(this.dedos[d][i - 1]!.x - this.metas[d][i - 1]!) : 0;
          const falta = this.metas[d][i]! - r.x;
          const tope = antes > 0.05 ? 0.35 : 2.3;
          r.v = r.v * Math.exp(-14 * dt) + Math.max(-tope, Math.min(tope, falta * 26)) * (1 - Math.exp(-14 * dt));
          r.x += r.v * dt;
        } else {
          const [k, a] = FLOJO[d];
          paso(r, meta, k * (1 + i * 0.35), a * (1 + i * 0.12), dt);
        }
        e += Math.abs(r.v) + Math.abs(meta - r.x);
      });
    });
    return e;
  }

  angulos(signo: 1 | -1) {
    const o: Record<string, number> = {};
    for (const d of DEDOS) this.dedos[d].forEach((r, i) => (o[`${d}${i}`] = r.x * signo));
    return o;
  }
}

/** La caída: de arriba, girando, hasta las yemas. t en segundos, T el momento de la atajada. */
export function caida(t: number, T: number, alto: number, vueltas = 2) {
  const u = Math.min(1, Math.max(0, t / T));
  return { y: -alto * (1 - u * u), giro: -(1 - u) * Math.PI * 2 * vueltas, ladeo: 0.42 * (1 - u) * (1 - u) };
}
