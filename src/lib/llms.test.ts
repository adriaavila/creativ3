import assert from "node:assert/strict";
import { test } from "node:test";
import { llmsTxt } from "./llms";

const TXT = llmsTxt();

test("llms.txt tiene la forma que leen los agentes: título, resumen y secciones", () => {
  assert.match(TXT, /^# allok\n\n> .+\n/);
  for (const h of ["## Precio", "## Qué hace", "## Empezar", "## Páginas"]) assert.ok(TXT.includes(`\n${h}\n`), `falta ${h}`);
});

test("llms.txt solo da el precio que decidió Adrián", () => {
  const prices = [...TXT.matchAll(/US\$\s?([\d,.]+)/g)].map((m) => Number(m[1]!.replace(/[,.]$/, "")));
  assert.ok(prices.length > 0);
  // US$99 es el agente; US$500 es el piso de los proyectos a medida de la agencia (Adrián, 2026-12-19).
  for (const p of prices) assert.ok(p === 99 || p === 500, `precio inesperado: US$${p}`);
  assert.ok(TXT.includes("Los primeros 7 días son gratis, sin tarjeta."));
  assert.ok(TXT.includes("30 días de garantía"));
  assert.ok(TXT.includes("hasta 3 personas del equipo"));
  assert.doesNotMatch(TXT, /todo el equipo|todo tu equipo/);
  assert.ok(!/%/.test(TXT.replace(/\(https?:[^)]+\)/g, "")), "un porcentaje en el texto");
});

test("llms.txt no repite puntos", () => {
  assert.ok(!/\.\.(?!\.)/.test(TXT.replace(/\(https?:[^)]+\)/g, "")));
});

test("llms.txt lleva al registro, al precio y a la comparación con Kommo", () => {
  assert.ok(TXT.includes("/register?"));
  assert.ok(TXT.includes("https://allok.fun/precio"));
  assert.ok(TXT.includes("https://allok.fun/alternativa-a/kommo"));
});
