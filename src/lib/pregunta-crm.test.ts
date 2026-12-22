import assert from "node:assert/strict";
import { test } from "node:test";
import { ASK_DAILY_LIMIT, PREGUNTA_CRM } from "./pregunta-crm";

function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

test("«Pregúntale a tu CRM» tiene la misma forma en los dos idiomas", () => {
  assert.deepEqual(shape(PREGUNTA_CRM.en), shape(PREGUNTA_CRM.es));
});

test("la pregunta del ejemplo es una de las sugeridas, que de verdad no gastan cupo", () => {
  for (const t of Object.values(PREGUNTA_CRM)) assert.ok(t.box.chips.includes(t.box.question));
});

test("el cupo que se promete es el del CRM y el ejemplo se declara ejemplo", () => {
  assert.equal(ASK_DAILY_LIMIT, 20);
  assert.ok(PREGUNTA_CRM.es.points.some((p) => p.body.includes("20 al día")));
  assert.ok(PREGUNTA_CRM.en.points.some((p) => p.body.includes("20 a day")));
  assert.equal(PREGUNTA_CRM.es.example, "Ejemplo");
});

test("ninguna promesa de más", () => {
  for (const t of Object.values(PREGUNTA_CRM)) {
    const txt = JSON.stringify(t);
    assert.doesNotMatch(txt, /ilimitad|unlimited|todo tu equipo|your whole team|partner/i);
  }
});
