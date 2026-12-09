import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og/card";

// La imagen al compartir /precio (src/lib/og/card.tsx): la pregunta que la página contesta.
export const alt = "¿Cuánto cuesta un agente de IA para WhatsApp? US$99 al mes, hasta 3 personas de tu equipo.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({ label: "Precio", title: "¿Cuánto cuesta un agente de IA para WhatsApp?", path: "/precio" });
}
