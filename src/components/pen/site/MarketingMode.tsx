"use client";

import { useRef, useState } from "react";

/**
 * «Modo marketing», como el de Sentry: encendido, la página habla con chispa;
 * apagado, dice lo mismo en llano. Cambia `data-mk` en la raíz y la línea
 * vuelve a medir, porque los textos cambian de largo.
 */
export default function MarketingMode({ label }: { label: string }) {
  const [on, setOn] = useState(true);
  const self = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const next = !on;
    setOn(next);
    const root = self.current?.closest<HTMLElement>(".pen");
    if (!root) return;
    root.dataset.mk = next ? "on" : "off";
    root.dispatchEvent(new CustomEvent("pen:redraw", { detail: null }));
  };

  return (
    <button ref={self} type="button" role="switch" aria-checked={on} className="site-mk" onClick={toggle}>
      <span className="site-mk-label">{label}</span>
      <span className="site-mk-track" aria-hidden="true">
        <span className="site-mk-thumb" />
      </span>
    </button>
  );
}
