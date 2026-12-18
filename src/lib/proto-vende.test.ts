import { test } from "node:test";
import assert from "node:assert/strict";
import * as V from "./proto-vende";

const ALL = JSON.stringify(V);

test("la cuenta: cuántos clientes pagan US$99", () => {
  assert.equal(V.clientsToPay(99), 1);
  assert.equal(V.clientsToPay(40), 3);
  assert.equal(V.clientsToPay(500), 1);
  assert.equal(V.clientsToPay(10), 10);
  assert.equal(V.clientsToPay(0), 99);
});

test("los resortes empiezan en 0, terminan en 1 y caben en linear()", () => {
  assert.equal(V.spring(0), 0);
  assert.equal(V.spring(1), 1);
  assert.equal(V.soft(1), 1);
  assert.ok(V.cssLinear(V.spring).startsWith("linear(0, "));
});

test("el texto no promete de más", () => {
  assert.doesNotMatch(ALL, /todo tu equipo|equipo entero|todo el equipo/i);
  assert.doesNotMatch(ALL, /recepcionista|paciente|cl[ií]nica|cobranza/i);
  // Ni porcentajes ni testimonios inventados: los únicos montos son los decididos.
  assert.doesNotMatch(ALL, /\d+\s?%/);
  for (const m of ALL.match(/US\$\d[\d,]*/g) ?? []) assert.ok(["US$99"].includes(m), m);
  assert.match(ALL, /hasta 3 personas/);
});
