import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BILL,
  COMPLAINTS,
  COST_FAQS,
  INCLUDED,
  OTHERS,
  STAY,
  SWITCH,
  TIMELINE,
  VARIANTS,
  MAX_SEATS,
  kommoReceipt,
  paysOffWith,
  registerFor,
  talkFor,
  usd,
} from "./pen-variants";

const ALL = [
  ...VARIANTS.flatMap((v) => [v.name, v.search, v.copies, v.measure]),
  ...INCLUDED,
  ...COMPLAINTS.flatMap((c) => [c.said, c.answer]),
  ...SWITCH.flatMap((s) => [s.when, s.title, s.body]),
  ...STAY,
  ...TIMELINE.flatMap((t) => [t.when, t.price, t.title, t.body]),
  ...BILL.flatMap((b) => [b.item, b.note, b.price]),
  ...OTHERS.flatMap((o) => [o.how, o.cost]),
  ...COST_FAQS.flatMap((f) => [f.q, f.a]),
].join(" ");

test("Kommo Avanzado: seis meses por adelantado y cerca de 83 respuestas del agente por persona", () => {
  assert.deepEqual(kommoReceipt(1), { seats: 1, monthly: 30, upfront: 180, replies: 83 });
  assert.deepEqual(kommoReceipt(3), { seats: 3, monthly: 90, upfront: 540, replies: 250 });
});

test("la factura compara el mismo equipo: no pasa de las 3 personas que incluye allok", () => {
  assert.equal(MAX_SEATS, 3);
  assert.equal(kommoReceipt(10).seats, 3);
  assert.match(ALL, /hasta 3 (personas|en Completo)/i);
  assert.doesNotMatch(ALL, /todo tu equipo|equipo entero|todo el equipo/i);
});

test("la cuenta de Kommo no se rompe con lo que escriba quien visita", () => {
  assert.equal(kommoReceipt(0).seats, 1);
  assert.equal(kommoReceipt(-4).seats, 1);
  assert.equal(kommoReceipt(Number.NaN).seats, 1);
  assert.equal(kommoReceipt(999).seats, 3);
  assert.equal(kommoReceipt(2.6).seats, 3);
});

test("los US$99 se pagan con los clientes que hagan falta, nunca con cero", () => {
  assert.equal(paysOffWith(50), 2);
  assert.equal(paysOffWith(99), 1);
  assert.equal(paysOffWith(100), 1);
  assert.equal(paysOffWith(10), 10);
  assert.equal(paysOffWith(0), 99);
  assert.equal(paysOffWith(Number.NaN), 99);
  assert.equal(paysOffWith(1_000_000), 1);
});

test("los montos se escriben como US$1,080", () => {
  assert.equal(usd(540), "US$540");
  assert.equal(usd(1080), "US$1,080");
});

test("cada variante sabe de dónde vino quien se registra o escribe", () => {
  for (const v of VARIANTS) {
    const url = new URL(registerFor(v.id));
    assert.equal(url.pathname, "/register");
    assert.equal(url.searchParams.get("utm_campaign"), v.id);
    assert.ok(talkFor(v.id).startsWith("https://wa.me/"));
  }
});

test("las variantes no prometen cifras ni hablan de un solo sector", () => {
  assert.ok(!/%|\bx\d|\d+\s?veces/i.test(ALL));
  assert.ok(!/recepcionista|paciente|cl[ií]nica|cuadra|f[áa]brica/i.test(ALL));
});

test("el único precio de allok que aparece es el que decidió Adrián", () => {
  const prices = [...ALL.matchAll(/US\$([\d,]+)/g)].map((m) => Number(m[1]!.replace(/,/g, "")));
  const kommo = new Set([kommoReceipt(3).upfront]);
  // La escalera que Adrián aprobó el 19 de diciembre de 2026 (plans.ts).
  const ladder = new Set([0, 49, 99, 199, 500]);
  for (const p of prices) assert.ok(ladder.has(p) || kommo.has(p), `precio inesperado: US$${p}`);
});
