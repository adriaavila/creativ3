import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og/card";
import { SITE_CARD_ALT, siteHomeCard } from "@/lib/og/site-card";

// La imagen al compartir el sitio del agente de WhatsApp (fue la portada hasta el 20 de diciembre) en tinta, con su titular y el precio.
// El cuaderno de Adrián (/adrian) conserva la suya, la del papel y la línea.
export const alt = SITE_CARD_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return siteHomeCard();
}
