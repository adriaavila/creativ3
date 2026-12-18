import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Vende from "@/components/proto-vende/Vende";
import { SITE_AGENT_CONTACT, SITE_LOGIN } from "@/lib/pen-site";
import { CRM_APP_URL } from "@/lib/crm-app";
import "@/components/proto-vende/vende.css";

// Prototipo «Vende» (14 de diciembre de 2026): Adrián pidió un prototipo que
// mejore mucho el UI de allok.fun para salir a vender, con la skill
// d3motion-pro como guía. No se indexa ni está en el menú. Si lo aprueba, su
// piel pasa a la portada; si no, esta carpeta se va.

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-vx",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "allok · Un agente de IA para tu WhatsApp (prototipo)" },
  robots: { index: false, follow: false },
};

const REGISTER = `${CRM_APP_URL}/register?utm_source=web&utm_medium=landing&utm_campaign=proto-vende`;

export default function Page() {
  return (
    <div className={jakarta.variable}>
      <Vende links={{ register: REGISTER, human: SITE_AGENT_CONTACT, login: SITE_LOGIN }} />
    </div>
  );
}
