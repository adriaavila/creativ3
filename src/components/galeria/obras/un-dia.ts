import { cssA, css, skyPalette } from "@/lib/sky";
import { acerca, type Montar } from "../lienzo";

/** Un día: el sol se arrastra, y con él cambian el cielo, el agua y la hora de todo. */
export const unDia: Montar = (pen, { quieto }) => {
  let [w, h, dia, quiere, t] = [1, 1, quieto ? 0.5 : 0.12, quieto ? 0.5 : 0.12, 0];
  /** La altura del sol: sale, sube y se mete. */
  const alto = (d: number) => Math.sin(Math.PI * (0.08 + 0.84 * d));
  const pinta = () => {
    const p = skyPalette(dia);
    const [mar, luz] = [h * 0.7, alto(dia)];
    const [sx, sy, r] = [w * (0.12 + 0.76 * dia), mar - luz * h * 0.5 + h * 0.04, Math.min(w, h) * 0.085];
    const cielo = pen.createLinearGradient(0, 0, 0, mar);
    cielo.addColorStop(0, css(p.high));
    cielo.addColorStop(0.62, css(p.mid));
    cielo.addColorStop(1, css(p.cloudLit));
    pen.fillStyle = cielo;
    pen.fillRect(0, 0, w, mar);
    const halo = pen.createRadialGradient(sx, sy, r * 0.5, sx, sy, r * 7);
    halo.addColorStop(0, cssA(p.cloudLit, 0.75));
    halo.addColorStop(0.35, cssA(p.cloudLit, 0.2));
    halo.addColorStop(1, cssA(p.cloudLit, 0));
    pen.fillStyle = halo;
    pen.fillRect(0, 0, w, mar);
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, w, mar);
    pen.clip();
    pen.fillStyle = "#fff6e6";
    pen.beginPath();
    pen.arc(sx, sy, r, 0, 7);
    pen.fill();
    pen.restore();
    const agua = pen.createLinearGradient(0, mar, 0, h);
    agua.addColorStop(0, css(p.mid));
    agua.addColorStop(1, css(p.high));
    pen.fillStyle = agua;
    pen.fillRect(0, mar, w, h - mar);
    // El camino de luz sobre el agua: cada raya es más ancha cuanto más cerca está de quien mira.
    const rayas = 26;
    for (let i = 0; i < rayas; i++) {
      const u = i / rayas;
      const y = mar + 3 + u ** 1.7 * (h - mar);
      const ancho = r * (0.8 + u * 3.4) * (0.62 + 0.38 * Math.sin(i * 2.4 + t * 1.6));
      const x = sx + Math.sin(i * 1.9 + t * 0.9) * r * (0.1 + u * 0.5);
      pen.fillStyle = cssA(p.cloudLit, 0.78 - u * 0.55);
      pen.beginPath();
      pen.ellipse(x, y, ancho, Math.max(1, h * 0.0016 + u * h * 0.0042), 0, 0, 7);
      pen.fill();
    }
  };
  return {
    mide(a, b) {
      [w, h] = [a, b];
    },
    cuadro(dt) {
      t += quieto ? 0 : dt;
      dia = quieto ? quiere : acerca(dia, quiere, dt, 4.5);
      pinta();
      return !quieto;
    },
    saluda() {
      quiere = 0.42;
    },
    toca(p) {
      if (p.fase === "baja" || p.fase === "mueve") quiere = Math.max(0, Math.min(1, (p.x - 0.12) / 0.76));
    },
    tecla(k) {
      if (k !== "ArrowLeft" && k !== "ArrowRight") return false;
      quiere = Math.max(0, Math.min(1, quiere + (k === "ArrowLeft" ? -0.06 : 0.06)));
      return true;
    },
  };
};
