import assert from "node:assert/strict";
import { test } from "node:test";
import { FEATURES, FOOT, HUB, MENUS, MOMENTS_SITE, PRICE, SITE_HUMAN, SITE_LOGIN, SITE_REGISTER, siteCopy } from "./pen-site";

const ALL = siteCopy();

// Las secciones de /prototipos/sitio a las que apuntan el menú y el pie (los `id` de la página).
const SECTIONS = new Set([
  "factura",
  "momentos",
  "producto",
  ...FEATURES.map((f) => f.id),
  "conecta",
  ...HUB.ways.map((w) => w.id),
  "prueba",
  "precio",
  "confianza",
  "preguntas",
  "final",
  "pie",
]);

test("el sitio no promete cifras", () => {
  assert.ok(!/%|\bx\d|\d+\s?veces/i.test(ALL));
});

test("el único precio es el que decidió Adrián, y los cuadros de ejemplo no llevan plata", () => {
  const prices = [...ALL.matchAll(/US\$\s?([\d,.]+)/g)].map((m) => Number(m[1]!.replace(/[,.]$/, "").replace(/,/g, "")));
  assert.ok(prices.length > 0);
  for (const p of prices) assert.equal(p, 99, `precio inesperado: US$${p}`);
  assert.equal(PRICE.amount, 99);
  assert.ok(!/(?<!US)\$\s?\d/.test(ALL), "un monto sin US$ en el texto");
});

test("habla de agentes para negocios, no de un solo sector", () => {
  // «Clínicas» aparece solo como enlace a su página de sector, junto a los demás.
  const copy = ALL.replace(/^Clínicas$/m, "");
  assert.ok(!/recepcionista|paciente|cl[ií]nica|cuadra|f[áa]brica|cobranza/i.test(copy));
});

test("cada enlace del menú y del pie lleva a una página o a una sección que existe", () => {
  const hrefs = [
    ...MENUS.flatMap((m) => [...m.groups.flatMap((g) => g.links.map((l) => l.href)), m.feature.href]),
    ...FOOT.columns.flatMap((c) => c.links.map((l) => l.href)),
  ];
  assert.ok(hrefs.length > 20);
  for (const href of hrefs) {
    if (href.startsWith("#")) assert.ok(SECTIONS.has(href.slice(1)), `sección inexistente: ${href}`);
    else assert.match(href, /^\/[a-z0-9/-]+(#[a-z-]+)?$/, `enlace raro: ${href}`);
  }
});

test("quien se registra desde el sitio llega marcado y quien quiere hablar va a WhatsApp", () => {
  const url = new URL(SITE_REGISTER);
  assert.equal(url.pathname, "/register");
  assert.equal(url.searchParams.get("utm_campaign"), "sitio");
  assert.equal(new URL(SITE_LOGIN).pathname, "/login");
  assert.ok(SITE_HUMAN.startsWith("https://wa.me/"));
});

test("los tres momentos y el recorrido del producto están completos", () => {
  assert.deepEqual(
    MOMENTS_SITE.map((m) => m.id),
    ["contesta", "agenda", "avisa"],
  );
  assert.deepEqual(
    FEATURES.map((f) => f.id),
    ["agente", "tono", "bandeja", "resultados"],
  );
});
