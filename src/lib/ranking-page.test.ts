import assert from "node:assert/strict";
import { test } from "node:test";
import { duracion, type Negocio } from "./ranking";
import { CIUDADES } from "./ranking-data";

// La página importa estilos y las fuentes de Next; en node no hay compilador que los resuelva.
require.extensions[".css"] = () => {};
require.cache[require.resolve("next/font/google")] = {
  exports: new Proxy({}, { get: (_, key) => (key === "__esModule" ? false : () => ({ className: "", variable: "" })) }),
} as unknown as NodeJS.Module;

test("el repo es público: aquí no se guardan mediciones", () => {
  for (const c of CIUDADES) assert.equal(c.negocios.length, 0, `${c.slug} tiene negocios en el código`);
});

/** El árbol como texto, con sus `key`. El `type` de un componente no viaja (y puede ser circular). */
const arbol = (nodo: unknown) => JSON.stringify(nodo, (k, v) => (k === "type" && typeof v !== "string" ? undefined : v));

test("el código privado de un negocio no viaja en la página pública del ranking", async (t) => {
  const Page = (await import("@/app/ranking/[ciudad]/page")).default;
  const negocio: Negocio = {
    codigo: "codigodeprueba0001",
    nombre: "Negocio de prueba",
    rubro: "clínica",
    aceptaSalir: true,
    intentos: [{ franja: "noche", enviado: "2026-01-01T20:00:00Z", respondio: "2026-01-01T20:02:00Z", contestoLaPregunta: true }],
  };
  const tarija = CIUDADES[0]!;
  const antes = { ...tarija };
  t.after(() => Object.assign(tarija, antes));
  Object.assign(tarija, { publicado: "2026-01-02", periodo: "de prueba", negocios: [negocio] });

  // Las `key` de React viajan en el payload de la página: se mira el árbol entero.
  const payload = arbol(await Page({ params: Promise.resolve({ ciudad: "tarija" }), searchParams: Promise.resolve({}) }));
  assert.ok(payload.includes("Negocio de prueba"), "el podio no salió");
  assert.ok(!payload.includes(negocio.codigo), "el código privado está en el payload");
  // En el celular, el camino de la pluma hasta la cifra tachaba el titular: la cifra va sin ese trazo.
  assert.ok(!payload.includes('"data-pen":"underline"'));

  const Nota = (await import("@/app/nota/[codigo]/page")).default;
  const nota = arbol(await Nota({ params: Promise.resolve({ codigo: negocio.codigo }), searchParams: Promise.resolve({}) }));
  assert.ok(nota.includes("Negocio de prueba"), "la nota no salió");
  assert.ok(!nota.includes('"data-pen":"underline"'));
});

test("la duración redondea antes de partir en horas y minutos", () => {
  assert.equal(duracion(119.6), "2 h");
  assert.equal(duracion(59.6), "1 h");
  assert.equal(duracion(80), "1 h 20 min");
  assert.equal(duracion(4.4), "4 min");
});
