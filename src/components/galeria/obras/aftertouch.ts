import type { Montar } from "../lienzo";
import { HORIZONTE } from "./avila";

/**
 * Aftertouch: hilos dorados colgados del horizonte del Ávila. Se tira de uno, se suelta y la montaña entera
 * responde: es una cuerda de 180 puntos, con tensión entre vecinos y ganas de volver a su lugar.
 */
const N = 180;
const PASO = 1 / 120;

export const aftertouch: Montar = (pen, { quieto }) => {
  let [w, h, lado] = [1, 1, 1];
  const corre = new Float64Array(N);
  const va = new Float64Array(N);
  let tira: { x: number; y: number } | null = null;
  let [y0, resto, elegido, teclado, solo] = [0, 0, 0.5, false, 0];

  const cumbre = (u: number) => {
    const at = Math.max(0, Math.min(360, u * 360));
    const i = Math.min(359, Math.floor(at));
    return (HORIZONTE[i]! + (HORIZONTE[i + 1]! - HORIZONTE[i]!) * (at - i)) / 2000;
  };
  const borde = (u: number) => h * 0.62 - cumbre(u) * Math.min(h * 0.36, w * 0.36);

  const integra = () => {
    const freno = quieto ? 12 : 2.2;
    for (let i = 1; i < N - 1; i++) {
      let f = 2900 * (corre[i - 1]! + corre[i + 1]! - 2 * corre[i]!) - 8 * corre[i]! - freno * va[i]!;
      if (tira) {
        const d = (i / (N - 1) - tira.x) / 0.034;
        if (Math.abs(d) < 3) f += 210 * Math.exp(-d * d) * (tira.y - corre[i]!);
      }
      va[i]! += f * PASO;
    }
    for (let i = 1; i < N - 1; i++) corre[i]! += va[i]! * PASO;
  };

  const pinta = () => {
    pen.fillStyle = "#07152c";
    pen.fillRect(0, 0, w, h);
    const hilos = Math.max(230, Math.ceil(w * 0.59));
    pen.lineWidth = Math.max(0.9, w / 1500);
    for (let i = 0; i <= hilos; i++) {
      const u = (i / hilos) * 1.18 - 0.09;
      const [x, c, y] = [u * w, cumbre(u), borde(u)];
      const at = Math.min(N - 1, Math.max(0, u * (N - 1)));
      const j = Math.min(N - 2, Math.floor(at));
      const dobla = (corre[j]! + (corre[j + 1]! - corre[j]!) * (at - j)) * lado;
      const deriva = w * (0.024 + 0.057 * c + 0.026 * Math.sin(14 * u));
      const hondo = Math.min(h * 0.24, w * 0.24) * (0.21 + 0.78 * c + 0.17 * Math.sin(13 * u));
      const [fx, fy] = [x + deriva, y + hondo + dobla * 0.62];
      const tinta = pen.createLinearGradient(x, y, fx, y + Math.max(3, fy - y));
      tinta.addColorStop(0, "#ffda64");
      tinta.addColorStop(0.48, "#e6a13d");
      tinta.addColorStop(1, "#ed5035");
      pen.strokeStyle = tinta;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.bezierCurveTo(x + deriva * 0.12, y + hondo * 0.48 + dobla, x + deriva * 0.62, fy + hondo * 0.38 + dobla * 0.32, fx, fy);
      pen.stroke();
    }
    if (teclado) {
      pen.fillStyle = "#fff2c9";
      pen.beginPath();
      pen.arc(elegido * w, borde(elegido) - 10, 4, 0, 7);
      pen.fill();
    }
  };

  return {
    mide(a, b) {
      [w, h, lado] = [a, b, Math.min(b, a * 0.95)];
    },
    cuadro(dt) {
      if (solo > 0) {
        solo -= dt;
        // El saludo: alguien invisible tira de la montaña y la suelta.
        tira = solo > 0 ? { x: 0.42, y: 0.17 * Math.min(1, (0.75 - solo) / 0.35) } : null;
      }
      for (resto += dt; resto >= PASO; resto -= PASO) integra();
      pinta();
      return !!tira || solo > 0 || va.some((v) => Math.abs(v) > 0.001) || corre.some((v) => Math.abs(v) > 0.0002);
    },
    saluda() {
      solo = 0.75;
    },
    toca(p) {
      if (p.fase === "baja") {
        [y0, teclado, solo] = [p.y, false, 0];
        corre.fill(0);
        va.fill(0);
      }
      if (p.fase === "baja" || p.fase === "mueve") {
        const y = Math.max(-0.45, Math.min(0.45, ((p.y - y0) * h) / lado + (p.fase === "baja" ? 0.1 : 0.045)));
        tira = { x: Math.max(0.015, Math.min(0.985, p.x)), y: quieto ? y * 0.35 : y };
      } else if (p.fase !== "pasa") tira = null;
    },
    tecla(k) {
      if (k === "ArrowLeft" || k === "ArrowRight") {
        [teclado, elegido] = [true, Math.max(0.03, Math.min(0.97, elegido + (k === "ArrowLeft" ? -0.04 : 0.04)))];
        return true;
      }
      if (k !== " " && k !== "Enter") return false;
      teclado = true;
      tira = { x: elegido, y: quieto ? 0.05 : 0.16 };
      setTimeout(() => (tira = null), 140);
      return true;
    },
  };
};
