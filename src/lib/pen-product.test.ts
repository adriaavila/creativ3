import assert from "node:assert/strict";
import { test } from "node:test";
import { GLYPHS } from "./pen-linea";
import { FAQS, HERO_CHAT, MOMENTS, nameFromWebsite, registerWithDemo } from "./pen-product";

test("cada momento de la portada tiene un dibujo que la línea sabe hacer", () => {
  for (const m of MOMENTS) assert.ok(GLYPHS.includes(m.glyph), m.after);
});

test("la portada no promete cifras: ni porcentajes ni «x veces»", () => {
  const all = [...MOMENTS.flatMap((m) => [m.before, m.after, m.body]), ...FAQS.flatMap((f) => [f.q, f.a])].join(" ");
  assert.ok(!/%|\bx\d|\d+\s?veces/i.test(all));
});

test("la conversación de ejemplo empieza con el paciente y termina con el agente", () => {
  assert.equal(HERO_CHAT[0].from, "patient");
  assert.equal(HERO_CHAT[HERO_CHAT.length - 1]!.from, "agent");
});

test("el nombre de la demo sale de la web", () => {
  assert.equal(nameFromWebsite("https://www.clinica-aurora.com/servicios"), "Clinica Aurora");
  assert.equal(nameFromWebsite("dentalsur.mx"), "Dentalsur");
  assert.equal(nameFromWebsite("  "), "");
});

test("el registro lleva la demo y el nombre del negocio", () => {
  const url = new URL(registerWithDemo("clinica-aurora", "Clínica Aurora"));
  assert.equal(url.pathname, "/register");
  assert.equal(url.searchParams.get("demo"), "clinica-aurora");
  assert.equal(url.searchParams.get("negocio"), "Clínica Aurora");
  assert.equal(url.searchParams.get("ref"), "demo:clinica-aurora");
});
