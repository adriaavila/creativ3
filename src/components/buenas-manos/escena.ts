import { CEL, crearCelular } from "./celular";
import { crearCinta, rayo, type Tinta } from "./cinta";
import { LOGO, crearLogo } from "./logo";
import { crearMano, rot3, type Colocacion } from "./mano";
import { ABIERTA, DIBUJA, GIRO, ManoViva, SOSTIENE, caida, paso, resorte, type Curvas } from "./movimiento";
import { ESPERA, marco, punta, trazar, type Marco, type Punta, type Trazo } from "./trazo";

/**
 * Dos manos y una línea. El símbolo de allok cae girando y queda flotando entre los índices, sostenido
 * por los rayos. Al bajar, la mano humana toma el punto del símbolo, que es la punta del lápiz, y
 * dibuja; la mano de IA recibe el lápiz a la mitad y lo devuelve; el último trazo es el borde de un
 * celular, que se enciende en las dos manos. Desde ahí cada app es una vuelta sobre las yemas.
 *
 * Posición 0 = el símbolo y el lápiz; 1..n = las apps. Al pie solo hay símbolo.
 */
export type App = { pantalla: string; color: [number, number, number] };
export type Opciones = { base: string; apps: App[]; espalda: string; punto: [number, number, number]; entrada?: boolean; pie?: boolean };

const T_ATAJA = 0.82;
const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => ((t = Math.min(1, Math.max(0, t))), t * t * (3 - 2 * t));
/** Lo que escribe la persona va en tiza; lo que escribe la IA, en azul encendido. */
const TIZA: [number, number, number] = [0.945, 0.95, 0.933];
const AZUL: [number, number, number] = [0.42, 0.55, 1];

/** Dónde está la yema de una mano y cómo entra el brazo. */
type Pose = { x: number; y: number; esc: number; rz: number };
const entre = (a: Pose, b: Pose, t: number): Pose => ({ x: mezcla(a.x, b.x, t), y: mezcla(a.y, b.y, t), esc: mezcla(a.esc, b.esc, t), rz: mezcla(a.rz, b.rz, t) });

export async function crearEscena(canvas: HTMLCanvasElement, op: Opciones) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "high-performance" });
  if (!gl) throw new Error("sin webgl2");
  const dpr = Math.min(canvas.clientWidth < 760 ? 2.5 : 2, window.devicePixelRatio || 1);
  const [humana, maquina] = await Promise.all([crearMano(gl, `${op.base}/humana`, 0), crearMano(gl, `${op.base}/maquina`, 1)]);
  // El celular recién se ve al terminar el dibujo: se pide después, para que las manos lleguen antes.
  let cel: Awaited<ReturnType<typeof crearCelular>> | null = null;
  const logo = crearLogo(gl);
  const cinta = crearCinta(gl, op.apps.length ? 2600 : 300);

  const H = new ManoViva(false);
  const M = new ManoViva(true);
  const giro = resorte(0);
  const sube = resorte(0);
  const suelta = resorte(0);
  const px = resorte(0);
  const py = resorte(0);
  const foco = resorte(0);
  let luz = 0;
  const color = [...op.punto] as [number, number, number];
  let t = 0;
  let atajado = false;
  let app = 0;
  let visible = 0;
  let meta = 0;
  /** El celular ya está en las manos. */
  let agarra = false;
  let empuje = 0;
  let toque = 0;
  let raton: [number, number] = [0, 0];
  let vida = 1;
  let m: Marco = marco(1, 1);
  let T: Trazo = trazar(m);
  /** El lápiz: cuánto pide el scroll y cuánto lleva dibujado. */
  let pide = 0;
  let hecho = 0;
  let lapiz: Punta = punta(T, m, 0);
  /** Los rayos: la fuerza de ahora, y los que están dibujados hasta el próximo cambio. */
  let chispa = 0;
  let cambio = 0;
  let rayos: { mano: 0 | 1; pts: (readonly [number, number])[]; fino: boolean }[] = [];
  let parpadeo = 1;

  H.ir(ABIERTA);
  M.ir(ABIERTA);
  if (op.entrada === false) {
    t = 99;
    atajado = true;
    luz = 1;
    H.ir(SOSTIENE);
    M.ir(SOSTIENE);
  }

  function medir() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const [W, A] = [Math.round(w * dpr), Math.round(h * dpr)];
    if (canvas.width !== W || canvas.height !== A || m.w !== w || m.h !== h) {
      canvas.width = W;
      canvas.height = A;
      m = marco(w, h);
      if (op.pie) m.logo = { x: w / 2, y: h * (m.alto ? 0.495 : 0.53), escala: m.logo.escala };
      T = trazar(m);
      lapiz = punta(T, m, hecho);
    }
  }

  function atajar() {
    atajado = true;
    toque = 1;
    chispa = 1.6;
    sube.v = Math.min(420, m.h * 0.5);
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
    chispa += ((atajado ? 0.62 : 0) - chispa) * (1 - Math.exp(-2.4 * dt));
    paso(px, raton[0], 46, 11, dt);
    paso(py, raton[1], 46, 11, dt);
    let e = Math.abs(px.v) + Math.abs(py.v);

    // El lápiz sigue al scroll con un poco de retraso. Un salto grande (un enlace del menú) no se dibuja entero.
    if (Math.abs(pide - hecho) > 0.4) hecho = pide - Math.sign(pide - hecho) * 0.06;
    const antes = lapiz.tramo;
    hecho += (pide - hecho) * (1 - Math.exp(-7 * dt));
    if (Math.abs(pide - hecho) < 0.0002) hecho = pide;
    e += Math.abs(pide - hecho) * 40;
    lapiz = punta(T, m, hecho);
    // El relevo: las dos yemas se tocan y salta la chispa.
    if (antes !== lapiz.tramo && [4, 5, 6, 7].includes(Math.max(antes, lapiz.tramo))) chispa = 1.3;

    if (atajado) {
      paso(giro, meta, 34, 8.4, dt);
      paso(sube, 0, 105, 10.5, dt);
      const girando = Math.min(1, Math.abs(giro.v) / 5);
      paso(suelta, app ? girando * 5 + empuje * 4 : 0, 180, 22, dt);
      const llega = suave((t - T_ATAJA - 0.06) / 0.4);
      luz = llega * (t < T_ATAJA + 0.26 && t > T_ATAJA + 0.12 ? 0.35 : 1);
      const lista = !!cel && app > 0 && hecho > 0.985;
      if (lista && !agarra) {
        // El trazo se cierra y el celular se enciende.
        sube.v = 90;
        toque = 1;
        chispa = 1.4;
        H.golpe(2.4);
        M.golpe(1.6);
      }
      agarra = lista;
      paso(foco, lista ? 1 : 0, lista ? 60 : 90, lista ? 14 : 19, dt);
      e += Math.abs(giro.v) + Math.abs(giro.x - meta) + Math.abs(sube.v) * 0.01 + Math.abs(sube.x) * 0.02 + (1 - llega) + Math.abs(foco.v);
      // Entre apps la pantalla cambia de espaldas. Al volver al lápiz el cuerpo se apaga donde está.
      if (visible && app && visible !== app && Math.cos(giro.x) < 0) visible = app;
      if (!visible && lista) visible = app;
      if (visible && !lista && foco.x < 0.02) visible = 0;
      const c = visible && app ? op.apps[visible - 1]!.color : op.punto;
      for (let i = 0; i < 3; i++) color[i] = mezcla(color[i]!, c[i]!, 1 - Math.exp(-7 * dt));
    }
    const f = suave((t - 0.12) / (T_ATAJA - 0.16));
    const curva = (g: number, dibuja: number): Curvas => {
      const o = {} as Curvas;
      for (const d of Object.keys(SOSTIENE) as (keyof Curvas)[]) {
        const listo = atajado ? mezcla(SOSTIENE[d], DIBUJA[d], dibuja) : ABIERTA[d] * (0.55 + 0.45 * f);
        o[d] = mezcla(listo, GIRO[d], g) + (atajado ? -giro.v * (d === "base" ? 0.004 : 0.016) - sube.v * (d === "base" ? 0 : 0.00035) : 0);
      }
      return o;
    };
    const [qh, qm] = quien();
    e += H.avanzar(curva(app ? suave(empuje) : 0, qh), dt, t, vida);
    e += M.avanzar(curva(app ? suave(empuje * 1.1) : 0, qm), dt, t, vida);
    return e;
  }

  /** Cuánto lleva el lápiz cada mano: [humana, máquina]. */
  function quien(): [number, number] {
    if (!op.apps.length) return [0, 0];
    const { tramo: k, t: s } = lapiz;
    const h = k === 0 ? suave(s / ESPERA) : k < 4 ? 1 : k === 4 ? 1 - suave((s - 0.4) / 0.6) : k === 5 ? 0 : k === 6 ? suave(s / 0.62) : 1;
    const q = k < 4 ? 0 : k === 4 ? suave(s / 0.62) : k === 5 ? 1 : k === 6 ? 1 - suave((s - 0.4) / 0.6) : 0;
    return [h, q];
  }

  /** Las dos manos ahora mismo, según el momento: con el símbolo, con el lápiz o con el celular. */
  function poses(): [Pose, Pose] {
    const { w, h, alto, logo: L, cel: C } = m;
    const f = atajado ? 1 : suave((t - 0.12) / (T_ATAJA - 0.14));
    const fuera = (1 - f) * (alto ? w * 0.5 : Math.min(460, w * 0.3));
    const escL = op.pie ? (alto ? Math.min(0.5, (w * 1.3) / 1180) : Math.min(1.05, (w * 0.86) / 1180)) : alto ? Math.min((w * 1.02) / 1180, (h * 0.5) / 1180) : Math.min((w * 0.49) / 1130, (h * 0.8) / 900);
    const rzL = alto ? -0.86 : -0.05;
    const hueco = (LOGO.radio + (alto ? 21 : 22)) * L.escala + suelta.x + Math.max(0, chispa - 0.7) * 14;
    const [co, se] = [Math.cos(rzL), Math.sin(rzL)];
    const hero = (s: 1 | -1): Pose => ({ x: L.x - lapiz.camara + s * co * (hueco + fuera), y: L.y + s * se * (hueco + fuera) + (alto ? 0 : -s * 9) + sube.x * 0.25, esc: escL, rz: rzL - s * ((1 - f) * 0.1 + sube.v * 0.00006) });
    if (!op.apps.length) return [hero(-1), hero(1)];

    const [qh, qm] = quien();
    const X = lapiz.x - lapiz.camara;
    const escT = alto ? Math.min(0.42, (h * 0.52) / 1180) : Math.min(0.68, (h * 0.62) / 900);
    const punta = (s: 1 | -1): Pose => ({ x: X + s * 5, y: lapiz.y + 5, esc: escT, rz: s * (alto ? 1.12 : 0.98) - (X - w / 2) * 0.0005 });
    const guardada = (s: 1 | -1): Pose => ({ x: w / 2 + s * w * 0.62, y: h * 1.12, esc: escT, rz: s * 0.9 });

    // Con el celular: las yemas en los cantos, siguiendo la vuelta y el mouse.
    const ry = px.x * 0.16;
    const borde = (CEL.w / 2) * C.mm - 4 + suelta.x;
    const diag = alto ? -1 : 0;
    const peso = sube.v * 0.00006;
    const sosten = (s: 1 | -1): Pose => ({ x: C.x + s * borde * Math.cos(ry), y: C.y + sube.x, esc: ((C.mm * 17) / 62) * (alto ? 0.68 : 1), rz: diag - s * (0.02 + peso) });

    const { tramo: k, t: s } = lapiz;
    let a = k === 0 ? entre(hero(-1), punta(-1), qh) : entre(guardada(-1), punta(-1), qh);
    let b = k === 0 ? entre(hero(1), guardada(1), suave((s - 0.1) / 0.6)) : entre(guardada(1), punta(1), qm);
    if (k === 9) {
      // La yema no suelta la línea: solo el brazo gira hasta quedar de costado, listo para sostener.
      const fin = suave((s - 0.6) / 0.4);
      a = { ...entre(a, sosten(-1), fin), x: X - 5 * (1 - fin), y: lapiz.y + 5 * (1 - fin) };
      b = entre(guardada(1), sosten(1), suave((s - 0.35) / 0.6));
    }
    const g = suave(foco.x);
    return g > 0 ? [entre(a, sosten(-1), g), entre(b, sosten(1), g)] : [a, b];
  }

  function pintar() {
    medir();
    const { w, h, logo: L, cel: C } = m;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.enable(gl!.BLEND);
    gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);

    const f = atajado ? 1 : suave((t - 0.12) / (T_ATAJA - 0.14));
    const nace = visible ? suave(foco.x * 1.5) : 0;
    const vista = { w, h, f: 1700, cx: w / 2, cy: visible ? C.y : L.y };
    const [ph, pm] = poses();
    const ry = px.x * 0.16 * nace;
    const rx = py.x * 0.07;

    // El símbolo flota: cae girando, frena en los rayos y se queda respirando.
    const cae = atajado ? { y: sube.x * 0.5 + Math.sin(t * 1.3) * 2.2 * vida, giro: giro.x, ladeo: 0 } : caida(t, T_ATAJA, L.y + 80, 1.5);
    const lx = L.x - lapiz.camara;
    const c: Colocacion = visible
      ? { x: C.x, y: C.y + sube.x, z: 0, escala: C.mm * mezcla(0.97, 1, nace), rx: -giro.x + py.x * 0.1, ry, rz: 0 }
      : { x: lx, y: L.y + cae.y, z: 0, escala: L.escala, rx: -cae.giro + py.x * 0.12, ry: px.x * 0.25, rz: cae.ladeo };
    const R = rot3(c.rx, c.ry, c.rz);
    const seFue = op.apps.length ? suave((lapiz.tramo ? 1 : lapiz.t / ESPERA) * 1.6 - 0.6) : 0;
    const X = lapiz.x - lapiz.camara;
    const titila = 0.75 + 0.25 * parpadeo;
    const luzEscena = {
      centro: (visible && nace > 0.4 ? [c.x, c.y, 0] : seFue > 0.5 ? [X, lapiz.y, 26] : [c.x, c.y, 8]) as [number, number, number],
      normal: (visible && nace > 0.4 ? [R[6], R[7], R[8]] : [0, 0, 1]) as [number, number, number],
      medio: (visible && nace > 0.4 ? [(CEL.w / 2) * C.mm, (CEL.h / 2) * C.mm] : [26 * L.escala, 26 * L.escala]) as [number, number],
      color,
      fuerza: visible && nace > 0.4 ? luz * nace * (1.1 + toque * 0.9) : luz * mezcla((1.15 + chispa * 1.5) * titila, 0.8, seFue),
      base: atajado ? 1 : 0.5 + 0.5 * f,
    };

    if (visible) cel?.pintar(c, visible - 1, color, luz * suave(foco.x * 2.2 - 1), vista, nace);
    if (!visible || nace < 1) logo.pintar(visible ? { ...c, x: lx, y: L.y, escala: L.escala, rx: 0, ry: 0 } : c, op.punto, luz * titila, vista, dpr, lx > -160 ? 1 : 0, 1 - seFue);

    const coloca = (p: Pose, s: 1 | -1): Colocacion => ({ x: p.x, y: p.y, z: -s * Math.sin(ry) * (CEL.w / 2) * C.mm + 8 * nace, escala: p.esc, rx, ry: ry * 0.8, rz: p.rz });
    const entra = suave(t / 0.3);
    humana.pintar(H.angulos(1), coloca(ph, -1), luzEscena, vista, entra);
    maquina.pintar(M.angulos(-1), coloca(pm, 1), luzEscena, vista, entra);

    lineas(ph, pm, seFue, nace, c.y);
    cinta.pintar(w, h, dpr, [0.2, 0.36, 1]);
  }

  /** El trazo del lápiz y los rayos, encima de todo. */
  function lineas(ph: Pose, pm: Pose, seFue: number, nace: number, ly: number) {
    const { w, alto, logo: L } = m;
    if (op.apps.length && seFue > 0 && nace < 1) {
      const g = alto ? 1.6 : 2;
      const tiza: Tinta = { nucleo: g, ancho: 9, halo: 0.12, color: TIZA };
      const azul: Tinta = { nucleo: g, ancho: 16, halo: 0.6, color: AZUL };
      const cam = lapiz.camara;
      const n = Math.floor(lapiz.i);
      const [ia, ib] = [T.corte[4]!, T.corte[5]!];
      for (let i = 0; i <= n; i++) {
        const x = T.x[i]! - cam;
        const ultimo = i === n;
        const x2 = (ultimo ? lapiz.x : T.x[i + 1]!) - cam;
        if (Math.max(x, x2) < -20 || Math.min(x, x2) > w + 20) continue;
        cinta.tramo(x, T.y[i]!, x2, ultimo ? lapiz.y : T.y[i + 1]!, i >= ia && i < ib ? azul : tiza, 1 - nace);
      }
      const r = mezcla(LOGO.rp * L.escala, alto ? 5 : 6, seFue);
      cinta.punto(lapiz.x - cam, lapiz.y, { nucleo: r, ancho: 44, halo: 0.9, color: [mezcla(0.96, 0.5, seFue), mezcla(0.97, 0.62, seFue), 1] }, (1 - nace) * seFue);
    }
    if (chispa < 0.05 || !luz) return;
    // Entre las yemas y el símbolo; en los relevos, de una yema a la otra; con el celular, un instante en los cantos.
    const relevo = lapiz.tramo === 4 || lapiz.tramo === 6;
    if (seFue > 0.35 && !relevo) return;
    if (relevo && chispa < 0.75) return;
    if (t > cambio) {
      cambio = t + 0.045;
      if (Math.random() < 0.14) parpadeo = Math.random() < 0.4 ? 0.4 : 1;
      rayos = [];
      const [a, b] = [[ph.x, ph.y] as const, [pm.x, pm.y] as const];
      if (relevo) rayos.push({ mano: 0, pts: rayo(a, b, 40 + Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.4), fino: false });
      else
        ([a, b] as const).forEach((p, mano) => {
          const [cx, cy, r] = [L.x - lapiz.camara, ly, (LOGO.radio - 2) * L.escala];
          const hacia = Math.atan2(p[1] - cy, p[0] - cx) + (Math.random() - 0.5) * 1.5;
          const fin = [cx + Math.cos(hacia) * r, cy + Math.sin(hacia) * r] as const;
          const largo = Math.hypot(p[0] - fin[0], p[1] - fin[1]);
          rayos.push({ mano: mano as 0 | 1, pts: rayo(p, fin, largo * 0.75), fino: false });
          const otro = hacia + (Math.random() < 0.5 ? 1 : -1) * (0.9 + Math.random() * 0.9);
          rayos.push({ mano: mano as 0 | 1, pts: rayo(p, [cx + Math.cos(otro) * r, cy + Math.sin(otro) * r], largo * 1.1), fino: true });
        });
    }
    const fuerza = Math.min(1, chispa * 1.5) * parpadeo * (1 - seFue / 0.36 * (relevo ? 0 : 1));
    for (const r of rayos) {
      const tinta: Tinta = r.fino ? { nucleo: 0.8, ancho: 9, halo: 0.45, color: [0.6, 0.7, 1] } : { nucleo: 1.35, ancho: 17, halo: 0.95, color: [0.95, 0.97, 1] };
      for (let i = 0; i < r.pts.length - 1; i++) cinta.tramo(r.pts[i]![0], r.pts[i]![1], r.pts[i + 1]![0], r.pts[i + 1]![1], tinta, fuerza);
    }
  }

  medir();
  return {
    /** El celular y las pantallas. */
    async apps() {
      if (!op.apps.length || cel) return;
      cel = await crearCelular(gl, op.apps.map((a) => a.pantalla), op.espalda);
      await cel.pedirResto();
    },
    /** Las fotos grandes, solo donde se notan. */
    afinar: () => (canvas.width > 1100 || dpr >= 2 ? Promise.all([humana.afinar(), maquina.afinar()]) : Promise.resolve([])),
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
      const [de, v] = [app, i > app ? 1 : -1];
      app = i;
      if (!de || !i || !agarra) return;
      meta += v * Math.PI * 2;
      empuje = 1;
      giro.v += v * 5;
    },
    /** Hasta dónde llegó el scroll dentro del dibujo, de 0 a 1. */
    dibujar(p: number) {
      pide = p;
    },
    /** Un toque: una vuelta entera, y con el símbolo además una descarga. */
    girar() {
      if (!atajado || Math.abs(meta - giro.x) > 1) return;
      meta += Math.PI * 2;
      giro.v += 6;
      if (app) empuje = 1;
      else descarga(1.8);
    },
    descarga: (n: number) => descarga(n),
    apuntar(x: number, y: number) {
      raton = [x, y];
    },
    vivir(v: number) {
      vida = v;
    },
    color: () => color,
    /** Para mover los textos junto con el dibujo. */
    lapiz: () => ({ camara: lapiz.camara, tramo: lapiz.tramo, t: lapiz.t, salto: m.salto }),
    /** Hay rayos en pantalla: se siguen dibujando aunque nadie toque nada. */
    encendida: () => !app && lapiz.tramo === 0,
    soltar() {
      cel?.soltar();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };

  function descarga(n: number) {
    chispa = n;
    toque = 1;
    sube.v += 120;
    H.golpe(2.6);
    M.golpe(1.8);
  }
}
export type Escena = Awaited<ReturnType<typeof crearEscena>>;
