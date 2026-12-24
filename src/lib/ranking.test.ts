import { test } from "node:test";
import assert from "node:assert/strict";
import { CIUDADES } from "./ranking-data";
import {
  duracion,
  insignia,
  medianaPublica,
  minutosDeRespuesta,
  notaIntento,
  notaNegocio,
  podioPublico,
  resumen,
  tabla,
  type Ciudad,
  type Negocio,
} from "./ranking";

const T = "2026-12-21T20:00:00-05:00";
const mas = (min: number) => new Date(Date.parse(T) + min * 60000).toISOString();

function neg(codigo: string, min: (number | null)[], extra: Partial<Negocio> = {}): Negocio {
  return {
    codigo,
    nombre: codigo,
    rubro: "clínica",
    aceptaSalir: true,
    intentos: min.map((m) => ({ franja: "noche", enviado: T, respondio: m === null ? undefined : mas(m), contestoLaPregunta: m !== null })),
    ...extra,
  };
}

test("sin respuesta o fuera de 48 h no cuenta", () => {
  assert.equal(minutosDeRespuesta({ franja: "laboral", enviado: T }), null);
  assert.equal(minutosDeRespuesta({ franja: "laboral", enviado: T, respondio: mas(49 * 60) }), null);
  assert.equal(minutosDeRespuesta({ franja: "laboral", enviado: T, respondio: mas(3) }), 3);
});

test("la nota va de 0 a 100", () => {
  assert.equal(notaIntento({ franja: "noche", enviado: T, respondio: mas(2), contestoLaPregunta: true }), 100);
  assert.equal(notaIntento({ franja: "noche", enviado: T }), 0);
  assert.equal(notaIntento({ franja: "noche", enviado: T, respondio: mas(13 * 60), contestoLaPregunta: true }), 25);
});

test("la nota del negocio promedia sus intentos", () => {
  assert.equal(notaNegocio(neg("a", [2, null])), 50);
});

test("en público solo salen los que aceptaron y con buena nota", () => {
  const c: Ciudad = {
    slug: "x",
    zona: "America/La_Paz",
    nombre: "X",
    pais: "Y",
    negocios: [neg("rapido", [1]), neg("oculto", [1], { aceptaSalir: false }), neg("lento", [null])],
  };
  assert.deepEqual(
    podioPublico(c).map((p) => p.negocio.codigo),
    ["rapido"],
  );
  assert.equal(tabla(c).at(-1)?.negocio.codigo, "lento");
  const r = resumen(c);
  assert.equal(r.sinRespuesta, 1);
  assert.equal(r.menosDe5Min, 2);
  assert.equal(r.medianaMin, 1);
});

test("la mediana de la ciudad no sale sin publicar ni cuando la mayoría no contestó", () => {
  const c: Ciudad = { slug: "x", zona: "America/La_Paz", nombre: "X", pais: "Y", negocios: [neg("a", [3])] };
  assert.equal(medianaPublica(c), null);
  assert.equal(medianaPublica({ ...c, publicado: "2026-12-21" }), 3);
  assert.equal(medianaPublica({ ...c, publicado: "2026-12-21", negocios: [neg("a", [3, null, null])] }), null);
});

test("textos de duración e insignia", () => {
  assert.equal(duracion(null), "sin respuesta en 48 h");
  assert.equal(duracion(80), "1 h 20 min");
  assert.equal(insignia(neg("a", [2])), "Responde en menos de 5 minutos");
  assert.equal(insignia(neg("a", [300])), null);
});

test("no hay datos inventados: nada se publica sin mediciones", () => {
  for (const c of CIUDADES) {
    if (c.publicado) assert.ok(c.negocios.length > 0, `${c.slug} está publicada sin negocios`);
  }
});

test("sin permiso no hay inscripción", async () => {
  const { inscripcionSchema } = await import("./mide-tu-negocio");
  const base = { negocio: "Clínica Sol", ciudad: "Bogotá", whatsapp: "+57 310 000 0000", email: "" };
  assert.equal(inscripcionSchema.safeParse({ ...base, permiso: false }).success, false);
  const ok = inscripcionSchema.safeParse({ ...base, permiso: true });
  assert.equal(ok.success, true);
  assert.equal(ok.success && ok.data.whatsapp, "+573100000000");
});
