import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { GLYPHS } from "./pen-linea";
import { BUILDS, FAQS, PROOFS, STEPS, VERSUS, nameFromWebsite, registerWithDemo } from "./pen-product";

const ALL = [
  ...PROOFS.flatMap((p) => [p.label, p.before, p.after, p.body]),
  ...BUILDS.flatMap((b) => [b.title, b.body]),
  ...STEPS.flatMap((s) => [s.title, s.body]),
  ...FAQS.flatMap((f) => [f.q, f.a]),
  ...VERSUS.flatMap((v) => [v.topic, v.tool, v.allok]),
].join(" ");

test("cada prueba de la portada tiene un dibujo que la línea sabe hacer y una captura que existe", () => {
  for (const p of PROOFS) {
    assert.ok(GLYPHS.includes(p.glyph), p.id);
    if (p.image) assert.ok(existsSync(`public${p.image.src}`), p.image.src);
  }
});

test("la portada no promete cifras: ni porcentajes ni «x veces»", () => {
  assert.ok(!/%|\bx\d|\d+\s?veces/i.test(ALL));
});

test("la portada habla de negocios, no de un solo sector, y no nombra lo que no está en producción", () => {
  assert.ok(!/recepcionista|paciente|cl[ií]nica|cuadra|f[áa]brica/i.test(ALL));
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
