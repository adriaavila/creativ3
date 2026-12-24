import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og/card";
import { AGENCIA_CARD, AGENCIA_CARD_ALT, siteHomeCard } from "@/lib/og/site-card";

// La imagen al compartir la portada: la agencia en tinta, con su titular y el precio de entrada.
// El sitio del agente (/agente-whatsapp) conserva la suya. El cuaderno de Adrián (/adrian), también.
export const alt = AGENCIA_CARD_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return siteHomeCard(AGENCIA_CARD);
}
