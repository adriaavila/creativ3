import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PLANS } from "./plans";
import { PRODUCT_COPY, PRODUCT_LOCALES, PRODUCT_PATH, SOCIAL, askAiLinks, money, productJsonLd, productPlans, socialLinks, type ProductCopy } from "./producto";
import { SEO_PAGES, seoPath } from "./seo-pages";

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

test("ronda 2: nada de configuración gratis", () => {
  for (const l of PRODUCT_LOCALES) {
    const txt = allText(PRODUCT_COPY[l]);
    assert.doesNotMatch(txt, /configur\w*[^.\n]{0,40}gratis|gratis[^.\n]{0,40}configur|free setup|set it up[^.\n]{0,40}free/i);
  }
});

/** Las rutas que existen en src/app (o que arman las páginas SEO). */
function routeExists(path: string): boolean {
  if (path === "/") return true;
  if (SEO_PAGES.some((p) => seoPath(p) === path)) return true;
  const app = join(process.cwd(), "src", "app");
  const segs = path.replace(/^\//, "").split("/");
  if (existsSync(join(app, ...segs, "page.tsx")) || existsSync(join(app, ...segs, "route.ts"))) return true;
  // /es/privacidad, /en/terms…: viven bajo [locale].
  return (segs[0] === "es" || segs[0] === "en") && existsSync(join(app, "[locale]", ...segs.slice(1), "page.tsx"));
}

test("ronda 2: cada enlace del menú y del pie lleva a una página o a una sección que existe", () => {
  const page = readFileSync(join(process.cwd(), "src", "components", "producto", "ProductPage.tsx"), "utf8");
  for (const l of PRODUCT_LOCALES) {
    const t = PRODUCT_COPY[l];
    const hrefs = [
      ...t.nav.menus.flatMap((m) => [...m.groups.flatMap((g) => g.links.map((x) => x.href)), m.feature.href]),
      ...t.foot.columns.flatMap((c) => c.links.map((x) => x.href)),
      ...t.foot.legal.map((x) => x.href),
    ];
    for (const href of hrefs) {
      const [path, hash] = href.split("#");
      if (path) assert.ok(routeExists(path), `${l}: ${href} no es una página`);
      else assert.ok(page.includes(`id="${hash}"`), `${l}: ${href} no es una sección de la página`);
    }
  }
});

test("ronda 2: el menú lleva a todas las páginas por sector y a todas las comparaciones", () => {
  for (const l of PRODUCT_LOCALES) {
    const t = PRODUCT_COPY[l];
    const inMenu = new Set(t.nav.menus.flatMap((m) => m.groups.flatMap((g) => g.links.map((x) => x.href))));
    const inFoot = new Set(t.foot.columns.flatMap((c) => c.links.map((x) => x.href)));
    for (const p of SEO_PAGES) {
      assert.ok(inMenu.has(seoPath(p)), `${l}: falta ${seoPath(p)} en el menú`);
      assert.ok(inFoot.has(seoPath(p)), `${l}: falta ${seoPath(p)} en el pie`);
    }
  }
});

test("ronda 2: los datos estructurados dan un precio por plan, sacado de plans.ts", () => {
  for (const l of PRODUCT_LOCALES) {
    const [app] = productJsonLd(l) as unknown as [{ offers: { price?: number; priceSpecification: { minPrice?: number } }[] }];
    const prices = app.offers.map((o) => o.price ?? o.priceSpecification.minPrice);
    assert.deepEqual(prices, productPlans().map((p) => p.price));
  }
});

test("ronda 2: «Pregúntale a tu IA» abre la misma pregunta en las tres", () => {
  const links = askAiLinks(PRODUCT_COPY.es.ai.prompt);
  assert.deepEqual(links.map((x) => x.name), ["ChatGPT", "Claude", "Perplexity"]);
  for (const x of links) assert.ok(x.href.startsWith("https://") && x.href.includes(encodeURIComponent("allok.fun/llms.txt")));
});

test("redes: solo Instagram, TikTok y X, cada una en su dominio, y sin enlace no se muestra", () => {
  assert.deepEqual(SOCIAL.map((s) => s.net), ["instagram", "tiktok", "x"]);
  const host = { instagram: "www.instagram.com", tiktok: "www.tiktok.com", x: "x.com" } as const;
  for (const s of SOCIAL) if (s.href) assert.equal(new URL(s.href).host, host[s.net], s.name);
  assert.deepEqual(socialLinks().map((s) => s.net), SOCIAL.filter((s) => s.href).map((s) => s.net));
  for (const l of PRODUCT_LOCALES) assert.ok(PRODUCT_COPY[l].social.corner && PRODUCT_COPY[l].social.label);
});

test("la página vive en /crm y /en/crm (Adrián, 2026-12-22: «que sea allok CRM en vez de producto»)", () => {
  assert.deepEqual(PRODUCT_PATH, { es: "/crm", en: "/en/crm" });
  for (const l of PRODUCT_LOCALES) {
    assert.ok(PRODUCT_COPY[l].meta.title.startsWith("allok CRM"));
    assert.ok(!PRODUCT_COPY[l].ai.prompt.includes("/producto") && !PRODUCT_COPY[l].ai.prompt.includes("/en/product"));
  }
  const config = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
  assert.ok(!/source: "\/crm"/.test(config), "/crm ya no redirige a /agente-whatsapp");
  assert.ok(config.includes('{ source: "/producto", destination: "/crm"'));
});

test("sin rótulos ni promesas que el CRM aún no confirma en producción", () => {
  for (const l of PRODUCT_LOCALES) {
    const text = JSON.stringify(PRODUCT_COPY[l]);
    assert.ok(!text.includes("Google Calendar"), `${l}: Google Calendar espera confirmación en producción`);
    assert.ok(!/80 ?%/.test(text), `${l}: el aviso al 80 % está apagado en producción`);
  }
});

test("entrar y registrarse pasan por allok.fun/login y /signup, listas para un dominio propio", () => {
  const config = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
  assert.ok(config.includes('{ source: "/login", destination: `${CRM_APP_URL}/login`'));
  assert.ok(config.includes('{ source: "/signup", destination: `${CRM_APP_URL}/register`'));
  const page = readFileSync(join(process.cwd(), "src", "components", "producto", "ProductPage.tsx"), "utf8");
  assert.ok(!page.includes("CRM_APP_URL"), "la página no enlaza directo a la app");
});

test("los planes y los cobros viven solo en /crm (Adrián, 2026-12-25: «allok.fun es aparte»)", () => {
  const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
  assert.ok(read("next.config.ts").includes('{ source: "/precio", destination: "/crm#planes"'));
  assert.ok(!existsSync(join(process.cwd(), "src", "app", "precio")));
  // El portafolio nombra el producto y enlaza a su página, sin sus precios. US$500 es el piso de los proyectos a medida.
  for (const f of ["buenas-manos.ts", "buenas-manos.en.ts", "agencia-web.ts", "agencia-web.en.ts", "seo.ts"]) assert.doesNotMatch(read("src", "lib", f), /US\$(49|99|199)\b/, f);
  for (const f of ["Portada.tsx", "Productos.tsx", "meta.ts"]) assert.doesNotMatch(read("src", "components", "buenas-manos", "paginas", f), /US\$(49|99|199)\b/, f);
  assert.doesNotMatch(read("src", "app", "agente-whatsapp", "page.tsx"), /US\$/);
});

test("la página dice lo que Meta cobra aparte y qué pasa con la tarjeta a los 7 días", () => {
  for (const l of PRODUCT_LOCALES) {
    const t = PRODUCT_COPY[l];
    assert.match(t.plans.foot, /1[.,]000/);
    assert.match(t.plans.meta.body, /1[.,]001/);
    assert.ok(t.plans.meta.result.includes("{n}") && t.plans.meta.result.includes("{usd}"));
    assert.ok(t.faq.items.some((f) => /tarjeta al elegir el plan|card when choosing the plan/.test(f.a)));
  }
});
