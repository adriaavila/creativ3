import { CRM_APP_URL } from "./crm-app";
import { FEATURES, MOMENTS_SITE, PRICE, SITE_FAQS, SITE_AGENT_CONTACT, SITE_REGISTER, TRUST } from "./pen-site";
import { SITE_URL } from "./seo";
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
    "> Un agente de IA para el WhatsApp de un negocio: contesta, agenda y anota cada venta, y le pasa la conversación a una persona cuando hace falta. US$99 al mes, hasta 3 personas del equipo. Hecho por Adrián Ávila.",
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
    "## Páginas",
    "",
    link("Inicio", "/", "el producto completo"),
    link("Precio", "/precio", "con una calculadora de cuántos clientes lo pagan"),
    ...comparisons,
    ...sectors,
    link("Producto: el agente de IA para WhatsApp", "/producto", "qué trae, cómo funciona, planes y preguntas, en una página"),
    link("Product page in English", "/en/product"),
    "",
    "## Optional",
    "",
    link("Privacidad", "/es/privacidad"),
    link("Términos", "/es/terminos"),
    link("Eliminación de datos", "/eliminacion-de-datos"),
    "",
  ].join("\n");
}
