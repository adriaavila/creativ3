"use client";

import { useState } from "react";

/** Compartir la insignia: WhatsApp, o copiar el texto. Sin el código privado en el enlace. */
export default function ShareNota({ insignia, negocio, ciudad, slug }: { insignia: string; negocio: string; ciudad: string; slug: string }) {
  const [copiado, setCopiado] = useState(false);
  const texto = `${negocio}: «${insignia}» en el ranking de respuesta por WhatsApp de ${ciudad}, medido por allok. https://allok.fun/ranking/${slug}`;

  return (
    <div className="pen-cta-row">
      <p className="pen-label">{insignia}</p>
      <a className="pen-btn" href={`https://wa.me/?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer">
        Compártelo
      </a>
      <button
        type="button"
        className="pen-link"
        onClick={() => {
          void navigator.clipboard?.writeText(texto).then(() => setCopiado(true));
        }}
      >
        {copiado ? "Copiado" : "Copiar el texto"}
      </button>
    </div>
  );
}
