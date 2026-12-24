import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import nextConfig from "../../next.config";
import sitemap from "../app/sitemap";
import { fde, preguntas } from "./agencia-web.en";
import { CONOCER, PRODUCTOS_MENU } from "./buenas-manos";
import { SOLTAR } from "./buenas-manos-cliente";
import { textos } from "./buenas-manos.en";
import { CASOS } from "./casos";
import { SIN_TRADUCIR, historia } from "./casos.en";
import { NOTAS } from "./cuaderno";
import { OBRAS_ARTE } from "./galeria";
import { IDIOMAS, PAGINAS, alternas, otro, ruta, type Pagina } from "./idioma";
import { llmsTxtEn } from "./llms";
import { SEO_PAGES, seoPath } from "./seo-pages";
import { SITE_URL } from "./seo";

const PAGS = Object.keys(PAGINAS) as Pagina[];
/** La forma de un dato: sus claves y cuántos elementos tiene cada lista, sin mirar el texto. */
const forma = (x: unknown): unknown =>
  Array.isArray(x) ? x.map(forma) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => [k, forma(v)])) : typeof x;
const textosDe = (x: unknown): string[] => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x).flatMap(textosDe) : []);
/** Lo que se lee en el sitio, en un idioma. */
const todo = (i: "es" | "en") => [
  textos(i),
  fde(i),
  preguntas(i),
  CASOS.map((c) => historia(c, i)),
  NOTAS.map((n) => [n.cree[i], n.titulo[i], n.cuerpo[i], n.sale?.texto[i]]),
  OBRAS_ARTE.map((o) => [o.titulo[i], o.tecnica[i], o.gesto[i], o.ve[i]]),
  CONOCER.map((c) => [c.nombre[i], c.que[i]]),
  PRODUCTOS_MENU[i],
  SOLTAR[i],
];

test("cada página tiene su ruta en los dos idiomas", () => {
  for (const p of PAGS) {
    assert.ok(existsSync(`src/app${PAGINAS[p].es === "/" ? "" : PAGINAS[p].es}/page.tsx`), PAGINAS[p].es);
    assert.ok(existsSync(`src/app/[locale]${PAGINAS[p].en.replace("/en", "")}/page.tsx`), PAGINAS[p].en);
    assert.deepEqual(alternas(p, "en").languages, { es: PAGINAS[p].es, en: PAGINAS[p].en, "x-default": PAGINAS[p].es });
  }
  assert.equal(otro(otro("es")), "es");
});

test("el inglés tiene lo mismo que el español: ni una clave ni una fila de menos", () => {
  assert.deepEqual(SIN_TRADUCIR, []);
  const [es, en] = [textos("es"), textos("en")];
  for (const k of Object.keys(es) as (keyof typeof es)[]) {
    // Las respuestas del CRM van por pregunta, y la pregunta cambia con el idioma.
    if (k === "RESPUESTAS_CRM") assert.equal(Object.keys(en[k]).length, Object.keys(es[k]).length);
    else assert.deepEqual(forma(en[k]), forma(es[k]), k);
  }
  assert.deepEqual(forma(fde("en")), forma(fde("es")));
  assert.deepEqual(forma(preguntas("en")), forma(preguntas("es")));
  for (const c of CASOS) assert.deepEqual(forma(historia(c, "en")), forma(historia(c, "es")), c.slug);
  for (const n of NOTAS) assert.equal(n.cuerpo.en.length, n.cuerpo.es.length, n.slug.es);
  assert.equal(SOLTAR.en.length, SOLTAR.es.length);
});

test("en inglés no queda español, y al revés", () => {
  // Los nombres propios sí llevan tilde: se quitan antes de mirar.
  const propios = /Mística|El Ávila|Ávila|José|Peñaflor|Adrián/g;
  for (const t of textosDe(todo("en"))) assert.doesNotMatch(t.replace(propios, ""), /[ñ¿¡]|\b(negocio|cliente|para|desde|está)\b/i, t);
  for (const t of textosDe(todo("es"))) assert.doesNotMatch(t.replace(/WhatsApp Business/g, ""), /\b(the|with|your|business)\b/i, t);
});

test("reglas de la casa en los dos idiomas: sin nombre, sin Partner, sin Cuadra ni promesas de equipo", () => {
  for (const i of IDIOMAS) {
    const t = JSON.stringify(todo(i));
    assert.doesNotMatch(t, /Adri[aá]n Ávila|partner|Cuadra|todo tu equipo|your whole team/i, i);
  }
  for (const f of readdirSync("src/components/buenas-manos/paginas")) {
    assert.doesNotMatch(readFileSync(`src/components/buenas-manos/paginas/${f}`, "utf8"), /Adri[aá]n Ávila|Cuadra\b/, f);
  }
  const llms = llmsTxtEn();
  for (const m of llms.matchAll(/US\$\s?([\d,.]+)/g)) assert.ok(["49", "99", "500"].includes(m[1]!.replace(/[,.]$/, "")), m[0]);
});

test("las obras y las notas no repiten dirección, y cada obra tiene su módulo y su imagen", () => {
  for (const i of IDIOMAS) {
    for (const lista of [OBRAS_ARTE, NOTAS]) assert.equal(new Set(lista.map((x) => x.slug[i])).size, lista.length);
  }
  for (const o of OBRAS_ARTE) {
    assert.ok(existsSync(`src/components/galeria/obras/${o.id}.ts`), o.id);
    assert.ok(existsSync(`public/galeria/${o.id}.jpg`), o.id);
  }
});

test("las direcciones viejas llevan a una página que existe, sin saltos de más", async () => {
  const vivas = new Set(PAGS.flatMap((p) => IDIOMAS.map((i) => ruta(p, i))));
  for (const i of IDIOMAS) {
    for (const c of CASOS) vivas.add(ruta("historias", i, c.slug));
    for (const o of OBRAS_ARTE) vivas.add(ruta("galeria", i, o.slug));
    for (const n of NOTAS) vivas.add(ruta("cuaderno", i, n.slug));
  }
  for (const p of SEO_PAGES) vivas.add(seoPath(p));
  const reglas = await nextConfig.redirects!();
  const de = (s: string) => reglas.find((r) => r.source === s)?.destination.split("#")[0];
  for (const s of ["/agencia", "/vocero", "/rei", "/projects/mistica", "/historia", "/work", "/lab", "/lab/type-weather", "/your-move", "/te-toca", "/adrian", "/pen", "/writing", "/projects", "/trabajo", "/portfolio", "/work/samer", "/work/rei-fm"]) {
    assert.ok(vivas.has(de(s) ?? ""), `${s} lleva a ${de(s)}`);
  }
  // Las siete notas en inglés conservan la dirección que tenían en /pen/ideas y en /writing.
  for (const s of ["start-with-the-sentence", "the-ai-proposes", "survive-a-bad-afternoon", "numbers-i-can-prove", "the-interface-is-the-handoff", "a-reply-is-not-an-outcome", "build-on-the-shoulders"]) {
    assert.ok(NOTAS.some((n) => n.slug.en === s), s);
  }
});

test("el sitemap trae cada página en los dos idiomas, una sola vez", () => {
  const urls = sitemap().map((u) => u.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const p of PAGS) for (const i of IDIOMAS) assert.ok(urls.includes(`${SITE_URL}${ruta(p, i)}`), ruta(p, i));
});
