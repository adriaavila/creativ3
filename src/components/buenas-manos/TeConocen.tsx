"use client";

import { useState } from "react";
import { IAS, preguntaNegocio, waNoMeConocen } from "@/lib/buenas-manos-cliente";
import type { Idioma } from "@/lib/idioma";

const T = {
  es: { titulo: "¿Te conoce la IA?", ejemplo: "Tu negocio y tu ciudad", hueco: "[el nombre y la ciudad de mi negocio]", preguntar: "Preguntar a", duda: "¿No te conoce, o se equivoca?", arreglo: "Eso lo arreglo" },
  en: { titulo: "Does AI know you?", ejemplo: "Your business and your city", hueco: "[my business's name and city]", preguntar: "Ask", duda: "It doesn't know you, or gets it wrong?", arreglo: "I fix that" },
};

/** La prueba: el nombre de tu negocio y la misma pregunta en la IA que uses. */
export default function TeConocen({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  const [negocio, setNegocio] = useState("");
  const nombre = negocio.trim();
  const q = encodeURIComponent(preguntaNegocio(nombre || t.hueco, idioma));
  return (
    <div className="bm-prueba">
      <label htmlFor="bm-negocio">{t.titulo}</label>
      <input id="bm-negocio" value={negocio} maxLength={80} autoComplete="organization" placeholder={t.ejemplo} onChange={(e) => setNegocio(e.target.value)} />
      <ul>
        {IAS.map((ia) => (
          <li key={ia.nombre}>
            <a href={ia.abre + q} target="_blank" rel="noopener noreferrer">
              {t.preguntar} {ia.nombre}
            </a>
          </li>
        ))}
      </ul>
      <p>
        {t.duda}{" "}
        <a className="bm-enlace" href={waNoMeConocen(nombre, idioma)} target="_blank" rel="noopener noreferrer">
          {t.arreglo}
        </a>
      </p>
    </div>
  );
}
