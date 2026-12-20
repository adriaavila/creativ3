import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { FEATURES, FOOT, HUB, MENUS, MOMENTS_SITE, NAV, PRICE, SITE_AGENT_CONTACT, SITE_LOGIN, SITE_REGISTER, siteCopy, siteHref } from "./pen-site";
import { SEO_PAGES, seoPath } from "./seo-pages";

const ALL = siteCopy();
const APP = join(process.cwd(), "src/app");
const SEO_PATHS = new Set(SEO_PAGES.map(seoPath));

/**
 * ¿Hay una ruta para este camino en src/app? Baja segmento por segmento; un
 * segmento dinámico vale solo para las páginas de búsqueda que existen.
 */
function routeExists(path: string): boolean {
  let dir = APP;
  let dynamic = false;
  for (const seg of path.split("/").filter(Boolean)) {
    if (existsSync(join(dir, seg))) dir = join(dir, seg);
    else {
      const param = readdirSync(dir).find((d) => d.startsWith("[") && !d.startsWith("[locale"));
      const locale = readdirSync(dir).find((d) => d === "[locale]");
      const next = param ?? (/^(es|en)$/.test(seg) ? locale : undefined);
      if (!next) return false;
      if (next !== "[locale]") dynamic = true;
      dir = join(dir, next);
    }
  }
  if (dynamic && !SEO_PATHS.has(path)) return false;
  return existsSync(join(dir, "page.tsx")) || existsSync(join(dir, "route.ts"));
}

// Las secciones de la portada a las que apuntan el menú y el pie (los `id` de la página).
const SECTIONS = new Set([
  "factura",
  "momentos",
  "producto",
  ...FEATURES.map((f) => f.id),
  "conecta",
  ...HUB.ways.map((w) => w.id),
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
  // US$500 es el piso de los proyectos a medida (Adrián, 2026-12-19: «desde $500 proyectos a medida»).
  for (const p of prices) assert.ok(p === 99 || p === 500, `precio inesperado: US$${p}`);
  assert.equal(PRICE.amount, 99);
  assert.ok(!/(?<!US)\$\s?\d/.test(ALL), "un monto sin US$ en el texto");
});

test("el equipo que entra es el del plan: hasta 3 personas, como cuenta el CRM", () => {
  assert.match(ALL, /hasta 3 personas/i);
  assert.doesNotMatch(ALL, /todo tu equipo|equipo entero|todo el equipo|equipo de cinco/i);
});

test("habla de agentes para negocios, no de un solo sector", () => {
  // «Clínicas» aparece solo como enlace a su página de sector, junto a los demás.
  const copy = ALL.replace(/^Clínicas$/m, "");
  assert.ok(!/recepcionista|paciente|cl[ií]nica|cuadra|f[áa]brica|cobranza/i.test(copy));
});

test("cada enlace del menú, del pie y de las secciones lleva a una página o a una sección que existe", () => {
  const hrefs = [
    NAV.priceHref,
    FOOT.agents.href,
    ...MENUS.flatMap((m) => [...m.groups.flatMap((g) => g.links.map((l) => l.href)), m.feature.href]),
    ...FOOT.columns.flatMap((c) => c.links.map((l) => l.href)),
    ...FEATURES.map((f) => f.link.href),
  ];
  assert.ok(hrefs.length > 20);
  for (const href of hrefs) {
    if (href.startsWith("#")) assert.ok(SECTIONS.has(href.slice(1)), `sección inexistente: ${href}`);
    else {
      assert.match(href, /^\/[a-z0-9/.-]+(#[a-z-]+)?$/, `enlace raro: ${href}`);
      assert.ok(routeExists(href.split("#")[0]!), `página inexistente: ${href}`);
    }
  }
});

test("fuera de la portada, las secciones se buscan en la portada", () => {
  assert.equal(siteHref("#precio", true), "#precio");
  assert.equal(siteHref("#precio", false), "/agente-whatsapp#precio");
  assert.equal(siteHref("/precio", false), "/precio");
});

test("quien se registra desde el sitio llega marcado y quien quiere hablar va a WhatsApp", () => {
  const url = new URL(SITE_REGISTER);
  assert.equal(url.pathname, "/register");
  assert.equal(url.searchParams.get("utm_campaign"), "portada");
  assert.equal(new URL(SITE_LOGIN).pathname, "/login");
  assert.ok(SITE_AGENT_CONTACT.startsWith("https://wa.me/"));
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
