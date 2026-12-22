import { join } from "node:path";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { ManoViva, REPOSO, SOSTIENE, caida } from "../components/buenas-manos/movimiento";
import { APPS, CONFIANZA, ESPALDA, SERVICIOS, IAS, META, PIE, TRAZO, WEBS } from "./buenas-manos";

test("cada imagen que se muestra existe en public", () => {
  for (const src of [ESPALDA, ...APPS.map((a) => a.pantalla), ...WEBS.map((w) => w.src)]) {
    assert.ok(existsSync(`public${src}`), src);
  }
});

test("lo de Meta va en texto: Tech Provider, sin Partner ni aval", () => {
  assert.match(META.titulo, /Tech Provider/);
  assert.doesNotMatch(JSON.stringify([META, CONFIANZA, SERVICIOS, APPS, TRAZO]), /partner/i);
  assert.match(META.nota, /No es una sociedad con Meta/);
});

test("las páginas del pie existen y la pregunta para la IA lleva llms.txt", () => {
  for (const [, href] of PIE.flatMap((c) => [...c.enlaces])) {
    if (href.startsWith("/")) assert.ok(existsSync(`src/app${href}/page.tsx`), href);
  }
  for (const ia of IAS) assert.match(decodeURIComponent(ia.href), /allok\.fun\/llms\.txt/);
});

test("el agente cuesta lo mismo que en /precio y tiene su página", () => {
  const agente = SERVICIOS.find((s) => s.id === "agente");
  assert.equal(agente?.precio, "US$99 al mes");
  assert.equal(agente?.href, "/agente-whatsapp");
});

test("todo enlace es interno o https", () => {
  for (const h of [...SERVICIOS.map((s) => s.href), ...WEBS.map((w) => w.href), ...APPS.flatMap((a) => (a.enlace ? [a.enlace.href] : []))]) {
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

test("el lápiz no se levanta: la línea es un solo tramo", () => {
  const fuente = readFileSync(join(process.cwd(), "src/components/buenas-manos/Trazo.tsx"), "utf8");
  const linea = fuente.split("const LINEA =")[1]!.split(";")[0]!;
  assert.equal((linea.match(/M\d/g) ?? []).length, 1);
});
