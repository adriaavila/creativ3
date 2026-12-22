import type { Montar } from "../lienzo";

/** Letras al viento: una palabra que se aparta de la mano y vuelve. Con teclado, la palabra es la de uno. */
type Letra = { c: string; x: number; y: number; dx: number; dy: number; g: number; vx: number; vy: number; vg: number; ancho: number };
const PALABRA = { es: "suéltalo", en: "let go" };

export const letras: Montar = (pen, { quieto, idioma }) => {
  let [w, h, cuerpo, palabra, propia] = [1, 1, 100, PALABRA[idioma], false];
  let todas: Letra[] = [];
  let mano = { x: -9999, y: -9999, vx: 0, vy: 0 };
  let soplo = 0;
  const familia = () => getComputedStyle(pen.canvas).fontFamily || "sans-serif";
  const compone = () => {
    const partes = palabra.split(" ");
    const lineas = w < h && partes.length > 1 ? partes : [palabra];
    const mide = (s: string) => pen.measureText(s).width;
    pen.font = `500 100px ${familia()}`;
    const ancho = Math.max(...lineas.map(mide), 1);
    cuerpo = Math.min((w * 0.82 * 100) / ancho, (h * 0.62) / lineas.length, 420);
    pen.font = `500 ${cuerpo}px ${familia()}`;
    const viejas = todas;
    todas = [];
    lineas.forEach((linea, l) => {
      let x = (w - mide(linea)) / 2;
      const y = h / 2 + (l - (lineas.length - 1) / 2) * cuerpo * 0.92;
      for (const c of linea) {
        const a = mide(c);
        const v = viejas[todas.length];
        todas.push({ c, ancho: a, x: x + a / 2, y, dx: v?.dx ?? 0, dy: v?.dy ?? -cuerpo * 0.2, g: v?.g ?? 0, vx: 0, vy: 0, vg: 0 });
        x += a;
      }
    });
  };
  const pinta = () => {
    pen.fillStyle = "#1f4bff";
    pen.fillRect(0, 0, w, h);
    pen.font = `500 ${cuerpo}px ${familia()}`;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.fillStyle = "#fff";
    for (const l of todas) {
      pen.save();
      pen.translate(l.x + l.dx, l.y + l.dy);
      pen.rotate(l.g);
      pen.fillText(l.c, 0, 0);
      pen.restore();
    }
  };
  return {
    mide(a, b) {
      [w, h] = [a, b];
      compone();
    },
    cuadro(dt, t) {
      let mueve = soplo > 0;
      soplo = Math.max(0, soplo - dt);
      const r = Math.max(cuerpo * 0.8, 90);
      for (const l of todas) {
        const [x, y] = [l.x + l.dx, l.y + l.dy];
        const d = Math.hypot(x - mano.x, y - mano.y);
        const f = quieto ? 0 : Math.max(0, 1 - d / r);
        const empuja = f * f * cuerpo * 46;
        const viento = soplo * Math.sin(t * 5 + l.x * 0.012) * cuerpo * 7;
        l.vx += (((x - mano.x) / (d || 1)) * empuja + mano.vx * f * 1.6 + viento - l.dx * 46 - l.vx * 6.4) * dt;
        l.vy += (((y - mano.y) / (d || 1)) * empuja + mano.vy * f * 1.6 - viento * 0.4 - l.dy * 46 - l.vy * 6.4) * dt;
        l.vg += ((l.vx / cuerpo) * 1.1 - l.g * 40 - l.vg * 5) * dt;
        l.dx += l.vx * dt;
        l.dy += l.vy * dt;
        l.g += l.vg * dt;
        if (quieto) l.dx = l.dy = l.g = 0;
        mueve ||= Math.abs(l.vx) + Math.abs(l.vy) > 0.6 || Math.abs(l.dx) + Math.abs(l.dy) > 0.6;
      }
      mano.vx *= 0.86;
      mano.vy *= 0.86;
      pinta();
      return mueve;
    },
    saluda() {
      soplo = 1.2;
    },
    toca(p) {
      if (p.fase === "sube" || p.fase === "sale") {
        mano = { x: -9999, y: -9999, vx: 0, vy: 0 };
        return;
      }
      const [x, y] = [p.x * w, p.y * h];
      const cerca = mano.x > -9000;
      mano = { x, y, vx: cerca ? (x - mano.x) * 40 : 0, vy: cerca ? (y - mano.y) * 40 : 0 };
    },
    tecla(k) {
      if (k === "Backspace") palabra = palabra.slice(0, -1);
      else if (k.length === 1 && /[\p{L}\p{N} !¡?¿.,]/u.test(k)) palabra = (propia ? palabra : "") + k;
      else return false;
      propia = true;
      if (palabra.length > 12) palabra = palabra.slice(-12);
      if (!palabra.trim() && k === "Backspace") [palabra, propia] = [PALABRA[idioma], false];
      compone();
      return true;
    },
  };
};
