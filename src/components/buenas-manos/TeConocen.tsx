"use client";

import { useState } from "react";
import { IAS, preguntaNegocio, waNoMeConocen } from "@/lib/buenas-manos-cliente";

/** La prueba: el nombre de tu negocio y la misma pregunta en la IA que uses. */
export default function TeConocen() {
  const [negocio, setNegocio] = useState("");
  const nombre = negocio.trim();
  const q = encodeURIComponent(preguntaNegocio(nombre || "[el nombre y la ciudad de mi negocio]"));
  return (
    <div className="bm-prueba">
      <label htmlFor="bm-negocio">¿Te conoce la IA?</label>
      <input id="bm-negocio" value={negocio} maxLength={80} autoComplete="organization" placeholder="Tu negocio y tu ciudad" onChange={(e) => setNegocio(e.target.value)} />
      <ul>
        {IAS.map((ia) => (
          <li key={ia.nombre}>
            <a href={ia.abre + q} target="_blank" rel="noopener noreferrer">
              Preguntar a {ia.nombre}
            </a>
          </li>
        ))}
      </ul>
      <p>
        ¿No te conoce, o se equivoca?{" "}
        <a className="bm-enlace" href={waNoMeConocen(nombre)} target="_blank" rel="noopener noreferrer">
          Eso lo arreglo
        </a>
      </p>
    </div>
  );
}
