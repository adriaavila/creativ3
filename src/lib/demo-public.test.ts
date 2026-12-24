import assert from "node:assert/strict";
import test from "node:test";
import { allokDemoProfile, publicDemoSlug } from "./demo-public";
import { PRICE } from "./pen-site";

test("la web oficial abre el agente actual aunque exista una demo de auditoría", () => {
  for (const url of ["https://allok.fun/", "http://www.allok.fun/precio"]) {
    assert.equal(publicDemoSlug(url), "allok-agente-whatsapp");
  }
  assert.notEqual(publicDemoSlug("https://allok.fun.example.com/"), "allok-agente-whatsapp");
  const [service] = allokDemoProfile().services;
  assert.match(service.name, /WhatsApp con CRM/);
  assert.ok(service.price?.includes(String(PRICE.amount)));
});

test("dos negocios con el mismo nombre tienen claves públicas distintas", () => {
  assert.notEqual(publicDemoSlug("https://sol.es/"), publicDemoSlug("https://sol.mx/"));
});
