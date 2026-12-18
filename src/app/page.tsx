import type { Metadata } from "next";
import Shell from "@/components/ak/Shell";
import Empresa from "@/components/startup/Empresa";

// La portada de allok como empresa (18 de diciembre de 2026): Adrián pidió cerrar allok.fun como la web de su
// startup, con la oferta de sus productos y la muestra de su trabajo. El sitio del agente de WhatsApp,
// que fue la portada desde el 9 de diciembre, vive en /agente.

const TITLE = "allok · AI that goes to work";
const DESCRIPTION =
  "allok deploys AI agents inside real businesses: on WhatsApp, the phone, the CRM and payments. Products, real work and how we start.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: "allok", type: "website", locale: "en" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <Shell>
      <Empresa />
    </Shell>
  );
}
