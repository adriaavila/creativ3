import { Rise } from "@/components/ak/Brand";
import Estado from "@/components/vitrina/Estado";
import Manos from "@/components/vitrina/Manos";
import ManosTrazo from "@/components/vitrina/ManosTrazo";

/**
 * La apertura de la portada de la empresa (rama del 18 de diciembre de 2026): el mismo cuadro que «Te toca»
 * (las manos, la respuesta y el estado), con lo que allok vende en vez de su nombre. Adrián pidió que
 * allok.fun fuera la web de su startup: oferta de productos y muestra de su trabajo.
 */
export default function Arranque() {
  return (
    <section id="inicio" className="hero portada" data-theme="ink" aria-labelledby="inicio-titulo">
      <h1 id="inicio-titulo" className="display">
        <Rise>AI that goes</Rise>
        <Rise line={1}>to work.</Rise>
      </h1>
      <p className="sub">
        <span>I deploy AI agents inside real businesses:</span> <span>on WhatsApp, the phone, the CRM and payments.</span>
      </p>
      <div className="portada-escena">
        <Manos>
          <ManosTrazo fotos />
        </Manos>
        <p className="respuesta">Tell me what eats your time.</p>
      </div>
      <Estado />
    </section>
  );
}
