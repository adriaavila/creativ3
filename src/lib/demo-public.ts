import { createHash } from "node:crypto";
import { demoProfileSchema } from "./demo-agent";
import { PRICE } from "./pen-site";

export function isAllokWebsite(website: string) {
  const host = new URL(website).hostname.toLowerCase();
  return host === "allok.fun" || host === "www.allok.fun";
}

export function publicDemoSlug(website: string) {
  if (isAllokWebsite(website)) return "allok-agente-whatsapp";
  return "web-" + createHash("sha256").update(website).digest("hex").slice(0, 32);
}

export function allokDemoProfile() {
  return demoProfileSchema.parse({
    summary: "allok ofrece un agente de IA para el WhatsApp de tu negocio. Responde consultas, agenda citas, registra ventas y pasa la conversación a tu equipo cuando hace falta.",
    services: [{
      name: "Agente de IA para WhatsApp con CRM",
      price: `US$${PRICE.amount} al mes por equipo`,
      notes: PRICE.includes.join(". "),
    }],
    faqs: [{ q: "¿Cómo lo pruebo?", a: "Tienes 7 días gratis, sin tarjeta. La configuración está incluida y puedes usar tu número de siempre." }],
    sourceUrls: ["https://allok.fun/", "https://allok.fun/precio"],
  });
}
