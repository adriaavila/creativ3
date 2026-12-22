import { CONTACT_EMAIL } from "@/lib/contact";

export const SITE_URL = "https://allok.fun";
export const SITE_NAME = "allok";

/**
 * Two entities on purpose: `allok` is the company that sells REI, Vocero and
 * the agency; Adrian is the person who builds them and whose portfolio lives
 * at /portfolio. Emitted once in the root layout.
 */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "allok",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      description:
        "allok es la empresa de una persona, Adrián Ávila, que trabaja con agentes de IA: apps, webs y agentes de WhatsApp a medida para negocios, desde US$500.",
      brand: { "@type": "Brand", name: "allok" },
      founder: { "@id": `${SITE_URL}/#adrian` },
      knowsLanguage: ["es", "en"],
      makesOffer: [
        { "@type": "Offer", name: "Apps y webs a medida", url: `${SITE_URL}/a-medida` },
        { "@type": "Offer", name: "Agente de IA para WhatsApp", url: `${SITE_URL}/agente-whatsapp` },
        { "@type": "Offer", name: "Rei, administración de edificios", url: "https://reiprop.tech" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#adrian`,
      name: "Adrian Avila Molina",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      jobTitle: "Industrial engineer · design engineer",
      description:
        "Industrial engineer who designs and builds commercial software: storefronts, CRMs, property platforms, booking apps and AI agents.",
      knowsAbout: [
        "Product design",
        "Design engineering",
        "Next.js",
        "TypeScript",
        "AI agents",
        "Stripe",
      ],
      sameAs: ["https://github.com/adriaavila"],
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
