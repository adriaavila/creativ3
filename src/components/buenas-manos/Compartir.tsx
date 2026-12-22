"use client";

import { useState } from "react";
import type { Idioma } from "@/lib/idioma";

const T = {
  es: { comparte: "Compartir", copiado: "Enlace copiado" },
  en: { comparte: "Share", copiado: "Link copied" },
};

/** La hoja de compartir del teléfono; donde no existe, copia el enlace. */
export default function Compartir({ url, texto, idioma }: { url: string; texto: string; idioma: Idioma }) {
  const [copiado, setCopiado] = useState(false);
  const t = T[idioma];
  const comparte = async () => {
    try {
      if (matchMedia("(pointer: coarse)").matches && navigator.share) return await navigator.share({ title: texto, url });
      await navigator.clipboard.writeText(url);
      setCopiado(true);
    } catch {
      // Cerró la hoja o el navegador no dejó copiar: la dirección sigue arriba.
    }
  };
  return (
    <button type="button" className="bm-enlace" onClick={comparte} aria-live="polite">
      {copiado ? t.copiado : t.comparte}
    </button>
  );
}
