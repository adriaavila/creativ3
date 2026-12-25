import { DESDE, OBRAS, RUTAS } from "./agencia-web";
import { fde, preguntas } from "./agencia-web.en";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "./contact";
import { CRM_APP_URL } from "./crm-app";
import { FEATURES, MOMENTS_SITE, PRICE, SITE_FAQS, SITE_AGENT_CONTACT, SITE_REGISTER, TRUST } from "./pen-site";
import { textos } from "./buenas-manos.en";
import { historias } from "./casos.en";
import { NOTAS } from "./cuaderno";
import { OBRAS_ARTE } from "./galeria";
import { ruta } from "./idioma";
import { GITHUB, INSTAGRAM, LINKEDIN, SITE_URL } from "./seo";
import { SEO_PAGES, seoPath } from "./seo-pages";

/**
 * /llms.txt: qué es allok y cuánto cuesta, en texto plano para agentes de IA
 * (la idea de pricing.md de Zernio). Se arma con el mismo texto del sitio, así
 * que no puede prometer otra cosa que la portada.
 */
export function llmsTxt(): string {
  const end = (t: string) => (/[.?!…]$/.test(t) ? t : `${t}.`);
  const link = (label: string, path: string, note?: string) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;
  const comparisons = SEO_PAGES.filter((p) => p.kind === "comparison").map((p) => link(p.h1, seoPath(p)));
  const sectors = SEO_PAGES.filter((p) => p.kind !== "comparison").map((p) => link(p.h1, seoPath(p)));

  return [
    "# allok",
    "",
    "> allok hace software con IA dentro de cada negocio, al modo de un forward deployed engineer: entra en la operación, conecta lo que ya se usa y construye lo que falta. Apps, experiencias web y agentes de IA a medida: diagnóstico gratis de 45 minutos, sprint de dos semanas desde US$500 con precio cerrado y una mensualidad para operar y mejorar los agentes. También vende un producto propio, un agente de IA para el WhatsApp de un negocio que contesta, agenda y anota cada venta, y le pasa la conversación a una persona cuando hace falta. Es un producto aparte, allok CRM, con sus planes en https://allok.fun/crm.",
    "",
    "## Proyectos a medida",
    "",
    `- Desde ${DESDE}, con precio cerrado antes de empezar. Experiencias web que venden (sitios, tiendas y landings), apps para el día a día del equipo y agentes de IA.`,
    "- Que te encuentren las IA y los buscadores: información clara, igual en todos lados y con menciones en sitios de terceros. Se mide antes y después, sin prometer posiciones.",
    "- Hablas con quien lo construye, de la primera conversación a la entrega.",
    ...OBRAS.filter((o) => o.status === "launched").map((o) => `- ${o.name} (${o.tipoEs}): ${o.lineaEs}`),
    link("Proyectos a medida", RUTAS.aMedida),
    "",
    "allok usa la API oficial de WhatsApp Business de Meta, con el número de siempre del negocio. El sitio está en español y en inglés; el producto, en español.",
    "",
    "## Precio",
    "",
    `- allok CRM, plan Completo: US$${PRICE.amount} al mes, con hasta 3 personas del equipo incluidas (contando al dueño). Todos los planes están en ${SITE_URL}/crm. allok no cobra por respuesta del agente y no hay créditos de IA.`,
    "- Aparte, Meta le cobra directo al negocio las plantillas y las respuestas que pasan de 1.000 al mes por número. allok no le suma nada.",
    "- La configuración es gratis.",
    "- Los primeros 7 días son gratis, sin tarjeta.",
    "- Mes a mes, sin contrato, con 30 días de garantía.",
    "- A medida (el agente conectado al sistema y los datos de una empresa): el precio se conversa y se sabe antes de empezar. Empieza con un diagnóstico gratis.",
    "",
    "Incluye:",
    ...PRICE.includes.map((x) => `- ${x}`),
    "",
    "## Qué hace",
    "",
    ...MOMENTS_SITE.map((m) => `- ${end(m.title)} ${m.body}`),
    ...FEATURES.map((f) => `- ${end(f.title)} ${f.body}`),
    "",
    "## Seguridad y control",
    "",
    ...TRUST.map((t) => `- ${end(t.title)} ${t.body}`),
    "",
    "## Preguntas frecuentes",
    "",
    ...SITE_FAQS.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Empezar",
    "",
    link("Probar el agente con la web de un negocio", "/alternativa-a/kommo#cambiate", "demo interactiva en el navegador, sin cuenta ni tarjeta"),
    `- [Crear cuenta, 7 días gratis sin tarjeta](${SITE_REGISTER})`,
    `- [Entrar](${CRM_APP_URL}/login)`,
    `- [Hablar con un agente por WhatsApp](${SITE_AGENT_CONTACT})`,
    "",
    "## Quién es",
    "",
    `- Adrián Ávila Molina, ingeniero industrial. Trabaja como forward deployed engineer: diseña, decide y entrega cada proyecto. [LinkedIn](${LINKEDIN}) · [GitHub](${GITHUB})`,
    `- allok en Instagram: ${INSTAGRAM}`,
    `- Contacto: ${CONTACT_EMAIL} o WhatsApp +${WHATSAPP_NUMBER}`,
    "",
    "## Páginas",
    "",
    link("Inicio", "/", "qué hace allok, sus productos, experiencias y servicios"),
    link("Historias", "/casos", "ocho negocios contados desde adentro: cómo estaba, qué se construyó y cómo quedó"),
    link("Galería", "/galeria", "seis obras interactivas hechas con código"),
    link("Cuaderno", "/cuaderno", "notas cortas de lo que deja cada trabajo"),
    link("Agente de IA para WhatsApp", RUTAS.agente, "el producto completo"),
    link("Cómo trabajo", RUTAS.aMedida, "un forward deployed engineer dentro de tu operación, paso a paso"),
    link("Productos", "/productos", "el agente para WhatsApp, Rei para edificios y Nodria para docentes, cada uno con su estado real"),
    link("In English", "/en", "the same site in English, with its own /en/llms.txt"),
    ...comparisons,
    ...sectors,
    link("allok CRM: el agente de IA para WhatsApp", "/crm", "qué trae, cómo funciona, los planes con sus precios, lo que cobra Meta aparte y preguntas, en una página"),
    link("allok CRM in English", "/en/crm"),
    "",
    "## Optional",
    "",
    link("Privacidad", "/es/privacidad"),
    link("Términos", "/es/terminos"),
    link("Eliminación de datos", "/eliminacion-de-datos"),
    "",
  ].join("\n");
}

/** /en/llms.txt: lo mismo para quien pregunta en inglés, armado con el texto de las páginas en inglés. */
export function llmsTxtEn(): string {
  const link = (label: string, path: string, note?: string) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;
  const { APPS, SERVICIOS } = textos("en");
  return [
    "# allok",
    "",
    "> allok builds software with AI inside each business, the way a forward deployed engineer works: it steps into the operation, connects what is already in use and builds what is missing. Custom apps, web experiences and AI agents: a free 45-minute diagnosis, a two-week sprint from US$500 at a fixed price, and a monthly fee to run and improve the agents. It also sells its own product, an AI agent for a business's WhatsApp that replies, books appointments and records every sale, and hands the conversation to a person when needed. It is a separate product, allok CRM, with its plans at https://allok.fun/en/crm.",
    "",
    "## Custom projects",
    "",
    `- From ${DESDE}, at a fixed price agreed before starting.`,
    ...SERVICIOS.map((s) => `- ${s.nombre}: ${s.detalle}`),
    link("How I work", ruta("comoTrabajo", "en"), fde("en").bajada),
    "",
    "## Products",
    "",
    ...APPS.map((a) => `- ${a.nombre}: ${a.frase} (${a.estado})`),
    link("Products", ruta("productos", "en")),
    link("WhatsApp agent", RUTAS.agente, "the full product page, in Spanish"),
    "",
    "## Stories",
    "",
    ...historias("en").map((c) => link(c.client, ruta("historias", "en", c.slug), c.headline)),
    "",
    "## Questions",
    "",
    ...preguntas("en").map((p) => `- ${p.q} ${p.a}`),
    "",
    "## Gallery and notebook",
    "",
    ...OBRAS_ARTE.map((o) => link(o.titulo.en, ruta("galeria", "en", o.slug), o.tecnica.en)),
    ...NOTAS.map((n) => link(n.titulo.en, ruta("cuaderno", "en", n.slug))),
    "",
    "## Who",
    "",
    `- Adrián Ávila Molina, industrial engineer. Works as a forward deployed engineer: designs, decides and delivers every project. [LinkedIn](${LINKEDIN}) · [GitHub](${GITHUB})`,
    `- allok on Instagram: ${INSTAGRAM}`,
    `- Contact: ${CONTACT_EMAIL} or WhatsApp +${WHATSAPP_NUMBER}`,
    "",
    "## Optional",
    "",
    link("En español", "/", "the same site in Spanish"),
    link("Privacy", "/en/privacy"),
    link("Terms", "/en/terms"),
    "",
  ].join("\n");
}
