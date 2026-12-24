import assert from "node:assert/strict";
import { test } from "node:test";
import { SKETCH_MAX, SKETCH_MIN, clip, sketchRequestSchema, sketchSchema, sketchWhatsappMessage } from "./pen-sketch";

test("la ruta pide un texto ni muy corto ni muy largo", () => {
  assert.equal(sketchRequestSchema.safeParse({ text: "x".repeat(SKETCH_MIN - 1) }).success, false);
  assert.ok(sketchRequestSchema.safeParse({ text: "x".repeat(SKETCH_MIN) }).success);
  assert.equal(sketchRequestSchema.safeParse({ text: "x".repeat(SKETCH_MAX + 1) }).success, false);
});

test("la ficha exige un dibujo conocido y tres pasos", () => {
  const ok = { problem: "You answer the same questions.", glyph: "bubble", result: "Answers, already written.", steps: ["a", "b", "c"] };
  assert.ok(sketchSchema.safeParse(ok).success);
  assert.equal(sketchSchema.safeParse({ ...ok, glyph: "rocket" }).success, false);
  assert.equal(sketchSchema.safeParse({ ...ok, steps: ["a"] }).success, false);
});

test("un campo largo del modelo se recorta en una palabra, y el mensaje de WhatsApp lleva el caso", () => {
  const long = "word ".repeat(80);
  const cut = clip(long, 90);
  assert.ok(cut.length <= 91 && cut.endsWith("…"));
  assert.equal(clip("  two   spaces ", 90), "two spaces");
  assert.equal(clip(undefined, 90), "");
  assert.match(sketchWhatsappMessage("My case here", "A result"), /"A result"\. My case: My case here$/);
  assert.match(sketchWhatsappMessage("My case here"), /What eats my time: My case here$/);
});
