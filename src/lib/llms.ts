import { DESDE, OBRAS, RUTAS } from "./agencia-web";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "./contact";
import { CRM_APP_URL } from "./crm-app";
import { FEATURES, MOMENTS_SITE, PRICE, SITE_FAQS, SITE_AGENT_CONTACT, SITE_REGISTER, TRUST } from "./pen-site";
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
    "> allok hace software con IA dentro de cada negocio, al modo de un forward deployed engineer: entra en la operación, conecta lo que ya se usa y construye lo que falta. Apps, experiencias web y agentes de IA a medida desde US$500. También vende un producto propio, un agente de IA para el WhatsApp de un negocio que contesta, agenda y anota cada venta, y le pasa la conversación a una persona cuando hace falta. US$99 al mes, hasta 3 personas del equipo.",
    "",
    "## Proyectos a medida",
    "",
    `- Desde ${DESDE}, con precio cerrado antes de empezar. Experiencias web que venden (sitios, tiendas y landings), apps para el día a día del equipo y agentes de IA.`,
    "- Que te encuentren las IA y los buscadores: información clara, igual en todos lados y con menciones en sitios de terceros. Se mide antes y después, sin prometer posiciones.",
    "- Hablas con quien lo construye, de la primera conversación a la entrega.",
    ...OBRAS.filter((o) => o.status === "launched").map((o) => `- ${o.name} (${o.tipoEs}): ${o.lineaEs}`),
    link("Proyectos a medida", RUTAS.aMedida),
    "",
    "allok usa la API oficial de WhatsApp Business de Meta, con el número de siempre del negocio. El sitio y el producto están en español.",
    "",
    "## Precio",
    "",
    `- US$${PRICE.amount} al mes, con hasta 3 personas del equipo incluidas (contando al dueño). No se paga por respuesta del agente y no hay créditos de IA.`,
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
    link("Inicio", "/", "qué hace allok, sus productos, experiencias, servicios y precios"),
    link("Historias", "/casos", "ocho negocios contados desde adentro: cómo estaba, qué se construyó y cómo quedó"),
    link("La historia y todo el trabajo", "/historia", "los proyectos uno por uno, con su estado real"),
    link("Agente de IA para WhatsApp", RUTAS.agente, "el producto completo"),
    link("Cómo trabajo", RUTAS.aMedida, "un forward deployed engineer dentro de tu operación, paso a paso"),
    link("Precio", "/precio", "con una calculadora de cuántos clientes lo pagan"),
    ...comparisons,
    ...sectors,
    "",
    "## Optional",
    "",
    link("Privacidad", "/es/privacidad"),
    link("Términos", "/es/terminos"),
    link("Eliminación de datos", "/eliminacion-de-datos"),
    "",
  ].join("\n");
}
