import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og/card";

// La imagen al compartir la comparación con Kommo (src/lib/og/card.tsx), con el titular de la página.
export const alt = "Alternativa a Kommo: tu WhatsApp con IA, sin pagar por cada persona.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({ label: "Alternativa a Kommo", title: "Tu WhatsApp con IA, sin pagar por cada persona.", path: "/alternativa-a/kommo" });
}
