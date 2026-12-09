import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og/card";
import { penHomeCard } from "@/lib/og/pen-card";

// La imagen al compartir el cuaderno de Adrián: el titular y la línea, en papel blanco.
// (Antes era la de la portada; desde el 9 de diciembre de 2026 la portada tiene la suya.)
export const alt = "I never lift the pen. Adrián Ávila: websites, systems and AI agents.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return penHomeCard();
}
