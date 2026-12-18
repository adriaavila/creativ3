import { PIEZAS } from "@/lib/vitrina";
import BarraWhatsApp from "@/components/vitrina/BarraWhatsApp";
import Cabecera from "@/components/vitrina/Cabecera";
import Cierre, { Pie } from "@/components/vitrina/Cierre";
import Diecinueve from "@/components/vitrina/Diecinueve";
import Escribeme from "@/components/vitrina/Escribeme";
import FichaIsla from "@/components/vitrina/FichaIsla";
import Agente from "@/components/vitrina/Agente";
import Obras from "@/components/vitrina/Obras";
import Arranque from "./Arranque";
import Como from "./Como";
import Para from "./Para";
import Productos from "./Productos";

/**
 * La portada de la empresa: el mismo andamio que Vitrina («Te toca», hoy en /your-move), con lo que allok
 * vende antes del trabajo. Arranque → para quién → productos → los cuatro trabajos y la fila con todos →
 * el agente para probar → cómo se trabaja → el cierre. `.lienzo` y la barra de WhatsApp funcionan igual
 * que en Vitrina: nada por encima lleva overflow ni transform.
 */
export default function Empresa() {
  return (
    <>
      <Cabecera />
      <div className="lienzo">
        <main id="contenido">
          <Arranque />
          <Para />
          <Productos />
          <Obras />
          <Diecinueve />
          <Agente />
          <Como />
        </main>
        <Cierre />
        <BarraWhatsApp>
          <Escribeme variante="barra" />
        </BarraWhatsApp>
      </div>
      <Pie />
      <FichaIsla ids={PIEZAS.map((p) => p.id)} />
    </>
  );
}
