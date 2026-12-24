import { acerca, type Montar } from "../lienzo";

/** Distancia: una sola cordillera de hilos que se abre en dos. ¿Cuánto hace falta para que sea otra montaña? */
const cresta = (x: number) =>
  Math.exp(-((x - 0.5) ** 2) / 0.065) * (0.69 + 0.14 * Math.sin(18 * x) + 0.08 * Math.cos(39 * x) + 0.035 * Math.sin(91 * x) + 0.016 * Math.cos(217 * x));

export const distancia: Montar = (pen, { quieto }) => {
  let [w, h] = [1, 1];
  let [abre, quiere] = [quieto ? 0.62 : 0.08, quieto ? 0.62 : 0.08];
  const pinta = () => {
    pen.fillStyle = "#07152c";
    pen.fillRect(0, 0, w, h);
    pen.lineWidth = Math.max(0.85, w / 1550);
    const n = Math.max(220, Math.round(w * 0.56));
    const alto = Math.min(h, w * 1.1);
    const suelo = h * 0.5 + alto * 0.17;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const p = cresta(u);
      const [x, y] = [(u * 1.15 - 0.075) * w, suelo - 0.41 * p * alto];
      const [fx, fy] = [x + abre * w * (0.17 - 0.08 * u), y + abre * alto * (0.035 + 0.24 * p)];
      const tinta = pen.createLinearGradient(x, y, fx, fy + 1);
      tinta.addColorStop(0, "#ffdb62");
      tinta.addColorStop(0.38, "#e79939");
      tinta.addColorStop(1, "#f04b38");
      pen.strokeStyle = tinta;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.quadraticCurveTo(x + 0.25 * (fx - x), fy + abre * alto * 0.045, fx, fy + 1);
      pen.stroke();
    }
  };
  return {
    mide(a, b) {
      [w, h] = [a, b];
    },
    cuadro(dt) {
      abre = quieto ? quiere : acerca(abre, quiere, dt, 4);
      pinta();
      return Math.abs(abre - quiere) > 0.0008;
    },
    saluda() {
      quiere = 0.62;
    },
    toca(p) {
      if (p.fase === "baja" || p.fase === "mueve" || p.fase === "pasa") quiere = Math.max(0, Math.min(1, (p.x - 0.12) / 0.76)) * 1.25;
    },
    tecla(k) {
      if (k !== "ArrowLeft" && k !== "ArrowRight") return false;
      quiere = Math.max(0, Math.min(1.25, quiere + (k === "ArrowLeft" ? -0.08 : 0.08)));
      return true;
    },
  };
};
