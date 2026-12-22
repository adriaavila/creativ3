import { CONTACT_EMAIL } from "@/lib/contact";

export const SITE_URL = "https://allok.fun";
export const SITE_NAME = "allok";
/** Las redes que existen. El pie, el JSON-LD y /llms.txt salen de aquí. */
export const LINKEDIN = "https://www.linkedin.com/in/adrian-avila-molina";
export const INSTAGRAM = "https://www.instagram.com/allok.growth";
export const GITHUB = "https://github.com/adriaavila";

/**
 * Dos entidades a propósito: `allok` es la empresa y Adrián la persona que la hace. Los `sameAs` le dicen
 * a Google y a las IA qué perfiles son de cada uno, que es como confirman de quién se habla. Sale una
 * vez, en el layout raíz.
 */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#allok`,
      name: "allok",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      description:
        "allok hace software con IA dentro de cada negocio: entra en la operación, conecta los sistemas que ya se usan y construye apps, experiencias web y agentes de IA a medida, desde US$500.",
      logo: `${SITE_URL}/icon.svg`,
      sameAs: [INSTAGRAM, "https://www.linkedin.com/company/81666869"],
      brand: { "@type": "Brand", name: "allok" },
      founder: { "@id": `${SITE_URL}/#adrian` },
      knowsLanguage: ["es", "en"],
      makesOffer: [
        { "@type": "Offer", name: "Experiencias web y apps a medida", url: `${SITE_URL}/a-medida` },
        { "@type": "Offer", name: "Agente de IA para WhatsApp", url: `${SITE_URL}/agente-whatsapp` },
        { "@type": "Offer", name: "Rei, administración de edificios", url: "https://reiprop.tech" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#adrian`,
      name: "Adrián Ávila Molina",
      alternateName: ["Adrian Avila", "Adrian Avila Molina"],
      url: SITE_URL,
      email: CONTACT_EMAIL,
      jobTitle: "Forward deployed engineer, ingeniero industrial",
      description:
        "Ingeniero industrial que trabaja como forward deployed engineer: entra en la operación de un negocio y construye ahí su software: experiencias web, tiendas, CRM, administración de edificios, reservas y agentes de IA.",
      worksFor: { "@id": `${SITE_URL}/#allok` },
      knowsAbout: [
        "Forward deployed engineering",
        "Diseño de experiencias web",
        "Agentes de IA",
        "WhatsApp Business API",
        "CRM para WhatsApp",
        "Posicionamiento en buscadores y en IA",
        "Next.js",
        "TypeScript",
      ],
      sameAs: [LINKEDIN, GITHUB],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "es",
    },
  ];
}

/** FAQPage de schema.org para una página con preguntas frecuentes. */
export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/**
 * JSON-LD listo para `<script type="application/ld+json">`. Escapa `<` como
 * recomienda la guía de JSON-LD de Next: un texto con `</script>` no cierra la
 * etiqueta.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
