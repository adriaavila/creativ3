import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { ManoViva, REPOSO, SOSTIENE, caida } from "../components/buenas-manos/movimiento";
import { TRAMOS, marco, punta, trazar } from "../components/buenas-manos/trazo";
import { APPS, CONFIANZA, ESPALDA, EXPERIENCIAS, META, PREGUNTA_POR_MI, RECONOCER, RESPUESTAS_CRM, SERVICIOS, TRAZO } from "./buenas-manos";
import { preguntaNegocio, waSoltar } from "./buenas-manos-cliente";
import { CASOS, HISTORIAS_EN_ORDEN } from "./casos";
import { PREGUNTA_CRM } from "./pregunta-crm";

test("cada imagen que se muestra existe en public", () => {
  for (const src of [ESPALDA, ...APPS.map((a) => a.pantalla), ...EXPERIENCIAS.map((w) => w.src)]) {
    assert.ok(existsSync(`public${src}`), src);
  }
});

test("lo de Meta va en texto: Tech Provider, sin Partner ni aval", () => {
  assert.match(META.titulo, /Tech Provider/);
  assert.doesNotMatch(JSON.stringify([META, CONFIANZA, SERVICIOS, APPS, TRAZO]), /partner/i);
  assert.match(META.nota, /No es una sociedad con Meta/);
});

test("la pregunta para la IA lleva a llms.txt", () => {
  assert.match(PREGUNTA_POR_MI, /allok\.fun\/llms\.txt/);
});

test("el agente es un producto aparte: sin precio en la portada, con enlace a /crm", () => {
  const agente = SERVICIOS.find((s) => s.id === "agente");
  assert.doesNotMatch(agente!.precio, /US\$/);
  assert.equal(agente?.href, "/crm");
});

test("todo enlace es interno o https", () => {
  for (const h of [...SERVICIOS.map((s) => s.href), ...EXPERIENCIAS.map((w) => w.href), ...APPS.flatMap((a) => (a.enlace ? [a.enlace.href] : []))]) {
    assert.match(h, /^(\/|https:\/\/)/);
  }
});

test("las dos manos llegan a la pose y se quedan quietas", () => {
  for (const maquina of [false, true]) {
    const mano = new ManoViva(maquina);
    mano.ir(REPOSO);
    mano.golpe(2);
    let energia = Infinity;
    for (let i = 0; i < 60 * 8; i++) energia = mano.avanzar(SOSTIENE, 1 / 60, i / 60, 0);
    assert.ok(energia < 0.05, `${maquina ? "máquina" : "humana"}: queda ${energia}`);
    for (const a of Object.values(mano.angulos(1))) assert.ok(Math.abs(a) < 0.3);
  }
});

test("el celular cae de arriba y llega derecho a las yemas", () => {
  assert.ok(caida(0, 1, 300).y === -300);
  const fin = caida(1, 1, 300);
  assert.equal(Math.abs(fin.y) + Math.abs(fin.giro) + Math.abs(fin.ladeo), 0);
});

test("el lápiz no se levanta: una sola línea, sin saltos, en computadora y en celular", () => {
  for (const [w, h] of [[1440, 860], [390, 780], [820, 1180]] as const) {
    const m = marco(w, h);
    const T = trazar(m);
    assert.equal(T.corte.length, TRAMOS.length);
    assert.equal(T.corte.at(-1), T.x.length - 1);
    for (let i = 1; i < T.x.length; i++) {
      const salto = Math.hypot(T.x[i]! - T.x[i - 1]!, T.y[i]! - T.y[i - 1]!);
      assert.ok(salto < 24, `${w}x${h}: salto de ${salto.toFixed(0)} px en el punto ${i}`);
    }
    // La punta también avanza sin saltar, y termina en el canto izquierdo del celular.
    const fin = punta(T, m, 1);
    assert.ok(Math.abs(fin.x - T.x.at(-1)!) < 1 && Math.abs(fin.camara - 5 * m.salto) < 1);
  }
});

test("cada experiencia dice qué se vive y qué deja, sin cifras que nadie midió", () => {
  assert.equal(EXPERIENCIAS.length, 7);
  for (const e of EXPERIENCIAS) assert.doesNotMatch(e.vive + e.deja, /\d|%/);
});

test("posicionamiento: nombra a las IA y no promete posiciones", () => {
  const ia = SERVICIOS.find((s) => s.id === "ia");
  assert.match(ia?.nombre ?? "", /IA y los buscadores/);
  assert.doesNotMatch(JSON.stringify([ia, RECONOCER]), /garantiz|primer lugar|número uno/i);
  assert.match(preguntaNegocio("Café Sol, Tarija", "es"), /«Café Sol, Tarija».*fuentes/);
});

test("cada pregunta sugerida del CRM tiene su respuesta de ejemplo", () => {
  const { chips, question } = PREGUNTA_CRM.es.box;
  for (const q of chips) assert.ok(q === question || RESPUESTAS_CRM[q]?.length, q);
});

test("lo que se suelta llega escrito al WhatsApp", () => {
  assert.match(decodeURIComponent(waSoltar("Los cobros", "es")), /Quiero soltar esto: Los cobros\./);
});

test("cada historia abre con su frase y ninguna queda fuera del índice", () => {
  assert.equal(HISTORIAS_EN_ORDEN.length, CASOS.length);
  for (const c of HISTORIAS_EN_ORDEN) {
    assert.ok(c.voz.length > 12 && c.voz.length < 60, c.slug);
    for (const i of [c.cover, ...c.gallery]) assert.ok(existsSync(`public${i.src}`), i.src);
  }
});
