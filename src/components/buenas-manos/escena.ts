import { CEL, crearCelular } from "./celular";
import { crearMano, rot3, type Colocacion } from "./mano";
import { ABIERTA, GIRO, ManoViva, SOSTIENE, caida, paso, resorte, type Curvas } from "./movimiento";

/**
 * Dos manos y un celular. El celular cae girando, las manos lo atajan entre los índices y desde ahí
 * cada cambio de app es una vuelta sobre el eje que une las dos yemas.
 */
export type App = { pantalla: string; color: [number, number, number] };
export type Opciones = { base: string; apps: App[]; espalda: string; entrada?: boolean };

const T_ATAJA = 0.82;
const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => ((t = Math.min(1, Math.max(0, t))), t * t * (3 - 2 * t));

export async function crearEscena(canvas: HTMLCanvasElement, op: Opciones) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "high-performance" });
  if (!gl) throw new Error("sin webgl2");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const tam = Math.max(canvas.clientWidth * dpr, 0) > 1100 ? "2x" : "1x";
  const [humana, maquina, cel] = await Promise.all([
    crearMano(gl, `${op.base}/mano-humana`, tam, 0),
    crearMano(gl, `${op.base}/mano-maquina`, tam, 1),
    crearCelular(gl, op.apps.map((a) => a.pantalla), op.espalda),
  ]);

  const H = new ManoViva(false);
  const M = new ManoViva(true);
  const giro = resorte(0);
  const sube = resorte(0);
  const suelta = resorte(0);
  const px = resorte(0);
  const py = resorte(0);
  const luz = resorte(0);
  const color = [...op.apps[0]!.color] as [number, number, number];
  let t = 0;
  let atajado = false;
  let app = 0;
  let visible = 0;
  let meta = 0;
  let empuje = 0;
  let toque = 0;
  let raton: [number, number] = [0, 0];
  let vida = 1;
  let w = 0;
  let h = 0;

  H.ir(ABIERTA);
  M.ir(ABIERTA);
  if (op.entrada === false) {
    t = 99;
    atajado = true;
    luz.x = 1;
    H.ir(SOSTIENE);
    M.ir(SOSTIENE);
  }

  function medir() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const W = Math.round(w * dpr);
    const A = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== A) {
      canvas.width = W;
      canvas.height = A;
    }
  }

  function atajar() {
    atajado = true;
    toque = 1;
    sube.v = Math.min(760, h * 0.85);
    giro.x = 0;
    giro.v = 1.5;
    H.golpe(5.2);
    M.golpe(3);
  }

  function mover(dt: number) {
    t += dt;
    if (!atajado && t >= T_ATAJA) atajar();
    empuje = Math.max(0, empuje - dt / 0.34);
    toque *= Math.exp(-3.2 * dt);
    paso(px, raton[0], 46, 11, dt);
    paso(py, raton[1], 46, 11, dt);
    let e = Math.abs(px.v) + Math.abs(py.v);
    if (atajado) {
      paso(giro, meta, 34, 8.4, dt);
      paso(sube, 0, 105, 10.5, dt);
      const girando = Math.min(1, Math.abs(giro.v) / 5);
      paso(suelta, girando * 5 + empuje * 4, 180, 22, dt);
      const llega = suave((t - T_ATAJA - 0.06) / 0.4);
      const titila = t < T_ATAJA + 0.26 && t > T_ATAJA + 0.12 ? 0.35 : 1;
      luz.x = llega * titila;
      e += Math.abs(giro.v) + Math.abs(giro.x - meta) + Math.abs(sube.v) * 0.01 + Math.abs(sube.x) * 0.02 + (1 - llega);
      // La pantalla cambia cuando nadie la ve: de espaldas.
      if (Math.cos(giro.x) < 0) visible = app;
      const c = op.apps[visible]!.color;
      for (let i = 0; i < 3; i++) color[i] = mezcla(color[i]!, c[i]!, 1 - Math.exp(-7 * dt));
    }
    const f = suave((t - 0.12) / (T_ATAJA - 0.16));
    const curva = (g: number): Curvas => {
      const o = {} as Curvas;
      for (const d of Object.keys(SOSTIENE) as (keyof Curvas)[]) {
        const listo = atajado ? SOSTIENE[d] : ABIERTA[d] * (0.55 + 0.45 * f);
        o[d] = mezcla(listo, GIRO[d], g) + (atajado ? -giro.v * (d === "base" ? 0.004 : 0.016) - sube.v * (d === "base" ? 0 : 0.00035) : 0);
      }
      return o;
    };
    e += H.avanzar(curva(suave(empuje)), dt, t, vida);
    e += M.avanzar(curva(suave(empuje * 1.1)), dt, t, vida);
    return e;
  }

  function pintar() {
    medir();
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.enable(gl!.BLEND);
    gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);

    const alto = w < 760;
    const mm = alto ? Math.min(w * 0.42 / CEL.w, (h * 0.46) / CEL.h) : Math.min((h * 0.66) / CEL.h, (w * 0.22) / CEL.w);
    const cx = w / 2;
    const cy0 = alto ? h * 0.66 : h * 0.555;
    const vista = { w, h, f: 1700, cx, cy: cy0 };
    const cae = atajado ? { y: sube.x, giro: giro.x, ladeo: 0 } : caida(t, T_ATAJA, cy0 + CEL.h * mm);
    const f = atajado ? 1 : suave((t - 0.12) / (T_ATAJA - 0.14));
    const fuera = (1 - f) * (alto ? w * 0.34 : Math.min(420, w * 0.24));
    const cy = cy0 + (atajado ? sube.x : 0);

    const rx = -cae.giro + (atajado ? py.x * 0.1 : 0);
    const ry = px.x * 0.16;
    const c: Colocacion = { x: cx, y: cy0 + cae.y, z: 0, escala: mm, rx, ry, rz: cae.ladeo };
    const R = rot3(c.rx, c.ry, c.rz);
    const luzEscena = {
      centro: [c.x, c.y, 0] as [number, number, number],
      normal: [R[6], R[7], R[8]] as [number, number, number],
      medio: [(CEL.w / 2) * mm, (CEL.h / 2) * mm] as [number, number],
      color,
      fuerza: luz.x * (1.25 + toque * 0.9),
      base: atajado ? 0.86 : 0.42 + 0.44 * f,
    };
    const esc = (mm * 17) / 62;
    const borde = (CEL.w / 2) * mm - 4 + suelta.x + fuera;
    const [co, se] = [Math.cos(ry), Math.sin(ry)];
    const diag = alto ? -0.62 : 0;
    const peso = atajado ? sube.v * 0.00006 : 0;
    const hx: Colocacion = { x: cx - borde * co, y: cy + (alto ? fuera * 0.9 : fuera * 0.16), z: borde * se + 8, escala: esc, rx: py.x * 0.07, ry: ry * 0.8, rz: diag + 0.02 + peso - (1 - f) * 0.1 };
    const mx: Colocacion = { x: cx + borde * co, y: cy - (alto ? fuera * 0.9 : -fuera * 0.16), z: -borde * se + 8, escala: esc, rx: py.x * 0.07, ry: ry * 0.8, rz: diag - 0.02 - peso + (1 - f) * 0.1 };

    cel.pintar(c, visible, color, luz.x, vista);
    humana.pintar(H.angulos(1), hx, luzEscena, vista, suave(t / 0.3));
    maquina.pintar(M.angulos(-1), mx, luzEscena, vista, suave(t / 0.3));
  }

  medir();
  return {
    listo: cel.pedirResto(),
    /** Avanza y pinta. Pasos fijos: el movimiento es el mismo a 30, 60 o 120 cuadros. */
    cuadro(dt: number) {
      let e = 0;
      let r = Math.min(dt, 0.1);
      while (r > 1e-5) {
        const s = Math.min(r, 1 / 120);
        e = mover(s);
        r -= s;
      }
      pintar();
      return e;
    },
    ir(i: number) {
      if (i === app) return;
      const v = i > app ? 1 : -1;
      app = i;
      meta += v * Math.PI * 2;
      if (atajado) {
        empuje = 1;
        giro.v += v * 5;
      }
    },
    apuntar(x: number, y: number) {
      raton = [x, y];
    },
    vivir(v: number) {
      vida = v;
    },
    color: () => color,
    soltar() {
      cel.soltar();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
export type Escena = Awaited<ReturnType<typeof crearEscena>>;
