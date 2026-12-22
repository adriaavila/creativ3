import { acerca, type Montar } from "../lienzo";

/** Todavía: una luz detrás de una cortina de hilos que buscan para dónde ir. Tocar teje la cortina de nuevo. */
export const todavia: Montar = (pen, { quieto }) => {
  let [w, h, t, semilla] = [1, 1, 0, 7];
  let [lx, ly, qx, qy] = [0.62, 0.42, 0.38, 0.55];
  let hilos: { x: number; fase: number; ondula: number; grosor: number; rojo: boolean }[] = [];
  const azar = (s: number) => () => {
    s = (s + 0x6d2b79f5) | 0;
    let k = Math.imul(s ^ (s >>> 15), 1 | s);
    k = (k + Math.imul(k ^ (k >>> 7), 61 | k)) ^ k;
    return ((k ^ (k >>> 14)) >>> 0) / 4294967296;
  };
  const teje = () => {
    const r = azar(semilla);
    const n = Math.max(32, Math.floor(w / 17));
    hilos = Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) * w) / n, fase: r() * Math.PI * 2, ondula: 0.55 + r() * 1.5, grosor: 0.6 + r() * 1.5, rojo: r() > 0.91 }));
  };
  const pinta = () => {
    pen.globalCompositeOperation = "source-over";
    pen.fillStyle = "#07152c";
    pen.fillRect(0, 0, w, h);
    const [gx, gy] = [w * lx, h * ly];
    const radio = Math.min(w, h) * (0.2 + lx * 0.08);
    const luz = pen.createRadialGradient(gx, gy, 0, gx, gy, radio * 2.2);
    luz.addColorStop(0, "rgba(255,211,61,.95)");
    luz.addColorStop(0.28, "rgba(255,211,61,.24)");
    luz.addColorStop(1, "rgba(7,21,44,0)");
    pen.fillStyle = luz;
    pen.fillRect(0, 0, w, h);
    pen.globalCompositeOperation = "screen";
    for (const s of hilos) {
      pen.beginPath();
      for (let i = -1; i <= 43; i++) {
        const y = (h * i) / 42;
        const cerca = Math.max(0, 1 - Math.hypot(s.x - gx, y - gy) / (radio * 2.4));
        const onda = Math.sin(i * 0.31 * s.ondula + s.fase + t * 4) * (9 + 20 * cerca);
        const x = s.x + onda + Math.sin((y / h + t) * Math.PI * 2 + s.fase) * 12 + (gx - w / 2) * cerca * 0.12;
        if (i < 0) pen.moveTo(x, y);
        else pen.lineTo(x, y);
      }
      pen.strokeStyle = s.rojo ? "rgba(240,75,56,.85)" : "rgba(58,112,255,.72)";
      pen.lineWidth = s.grosor;
      pen.stroke();
    }
  };
  return {
    mide(a, b) {
      [w, h] = [a, b];
      teje();
    },
    cuadro(dt) {
      if (quieto) [lx, ly] = [qx, qy];
      else [t, lx, ly] = [t + dt * 0.18, acerca(lx, qx, dt, 3.5), acerca(ly, qy, dt, 3.5)];
      pinta();
      return !quieto;
    },
    toca(p) {
      if (p.fase === "baja") {
        semilla++;
        teje();
      }
      if (p.fase !== "sube" && p.fase !== "sale") [qx, qy] = [p.x, p.y];
    },
    tecla(k) {
      if (k === " " || k === "Enter") {
        semilla++;
        teje();
        return true;
      }
      const d = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[k];
      if (!d) return false;
      [qx, qy] = [Math.max(0, Math.min(1, qx + d[0]!)), Math.max(0, Math.min(1, qy + d[1]!))];
      return true;
    },
  };
};
