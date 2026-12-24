import type { Metadata } from "next";
import SiteShell from "@/components/pen/site/SiteShell";
import MideForm from "@/components/ranking/MideForm";
import "@/components/ranking/ranking.css";

// /mide-tu-negocio: el dueño pide que lo midamos. Con su permiso, allok le
// escribe una vez desde su número oficial: es la parte del ranking que escala
// sin escribirle a nadie en frío. Sin indexar hasta que el piloto salga.

export const metadata: Metadata = {
  title: { absolute: "¿Cuánto tarda tu negocio en responder un WhatsApp? Mídelo gratis · allok" },
  description: "Déjanos tu WhatsApp y te escribimos una vez, como un cliente, a una hora al azar. Después te llega tu nota de 0 a 100.",
  alternates: { canonical: "/mide-tu-negocio" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <SiteShell>
      <section className="pen-hero is-product is-answer rk" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <p className="pen-label">Gratis · una sola vez</p>
        <h1 id="pen-title" className="pen-display" data-pen="start">
          ¿Cuánto tarda tu negocio en <em>responder?</em>
        </h1>
        <div className="pen-answer">
          <p className="pen-answer-note">
            Te escribimos una vez por WhatsApp en los próximos 7 días, a una hora al azar, como lo haría un cliente. Tú contestas
            como siempre. Después te mandamos tu nota de 0 a 100 y cómo te comparas con tu ciudad.
          </p>
          <MideForm />
        </div>
      </section>
    </SiteShell>
  );
}
