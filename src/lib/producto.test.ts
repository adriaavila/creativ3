import assert from "node:assert/strict";
import { test } from "node:test";
import { PLANS } from "./plans";
import { PRODUCT_COPY, PRODUCT_LOCALES, money, productPlans, type ProductCopy } from "./producto";

/** Todo el texto visible de un idioma, en una sola cadena. */
function allText(t: ProductCopy): string {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") out.push(v);
    else if (typeof v === "function") out.push(String((v as (x: string) => string)("X")));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(t);
  return out.join("\n");
}

/** La forma del objeto: las mismas llaves y largos de lista en los dos idiomas. */
function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

test("los dos idiomas tienen exactamente la misma estructura", () => {
  assert.deepEqual(shape({ ...PRODUCT_COPY.en, lang: "" }), shape({ ...PRODUCT_COPY.es, lang: "" }));
});

test("los planes salen de plans.ts y cada uno tiene su texto en los dos idiomas", () => {
  const plans = productPlans();
  assert.deepEqual(
    plans.map((p) => p.price),
    ["esencial", "completo", "equipo", "a-medida"].map((k) => PLANS.find((p) => p.key === k)!.price),
  );
  for (const l of PRODUCT_LOCALES) for (const p of plans) assert.ok(PRODUCT_COPY[l].plans.copy[p.key], `${l}: falta ${p.key}`);
});

test("los cupos y topes que promete el texto son los del CRM", () => {
  const byKey = Object.fromEntries(PLANS.map((p) => [p.key, p]));
  const es = PRODUCT_COPY.es.plans.copy;
  assert.ok(es.esencial!.features.some((f) => f.includes(`${byKey.esencial!.seats} persona`)));
  assert.ok(es.completo!.features.some((f) => f.includes(`Hasta ${byKey.completo!.seats} personas`)));
  assert.ok(es.equipo!.features.some((f) => f.includes(`Hasta ${byKey.equipo!.seats} personas`)));
  assert.ok(es.equipo!.features.some((f) => f.includes("10.000")));
});

test("ninguna promesa que no podemos cumplir", () => {
  for (const l of PRODUCT_LOCALES) {
    const txt = allText(PRODUCT_COPY[l]);
    // Completo es hasta 3 personas contando al dueño.
    assert.doesNotMatch(txt, /todo tu equipo|todo el equipo|your whole team|unlimited|ilimitad/i);
    // El sello es texto nuestro: nunca «Partner» de Meta.
    assert.doesNotMatch(txt, /partner/i);
    // Sin cifras propias inventadas: nada de clientes, cuentas o comunidad.
    assert.doesNotMatch(txt, /\+\d+\s*(clientes|customers|negocios|businesses)|comunidad|community/i);
  }
});

test("las dos cifras de mercado son las del estudio citado", () => {
  for (const l of PRODUCT_LOCALES) {
    const values = PRODUCT_COPY[l].now.stats.map((s) => s.value);
    assert.equal(values[0], "42 h");
    assert.equal(values[1], "7×");
  }
});

test("los montos se escriben como en cada idioma", () => {
  assert.equal(money(1990, "es"), "US$1.990");
  assert.equal(money(1990, "en"), "US$1,990");
  assert.equal(money(49, "es"), "US$49");
});
