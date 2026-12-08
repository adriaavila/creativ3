"use client";

import { useEffect, useRef, useState } from "react";
import { ALLOK_PRICE, paysOffWith } from "@/lib/pen-variants";

const PRESETS = [20, 60, 150, 500] as const;

/**
 * «La cuenta»: una frase con un número que se cambia. Quien visita pone cuánto
 * le deja un cliente nuevo y la frase dice con cuántos clientes al mes se pagan
 * los US$99. Solo divide: no supone cuántos mensajes llegan ni cuántos compran.
 */
export default function PayoffSentence() {
  const [value, setValue] = useState("60");
  const n = paysOffWith(Number(value || "0"));
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    box.current?.closest(".pen")?.dispatchEvent(new CustomEvent("pen:redraw", { detail: null }));
  }, [n, value.length]);

  return (
    <div className="pen-payoff-box" ref={box}>
      <p className="pen-payoff">
        Si un cliente nuevo te deja{" "}
        <label className="pen-num">
          <span className="pen-sr">Lo que te deja un cliente nuevo, en dólares</span>
          <span aria-hidden="true">US$</span>
          {/* El campo mide lo que mide su número: una copia invisible le da
              el ancho exacto, así la coma queda pegada como en una frase. */}
          <span className="pen-num-field">
            <span className="pen-num-mirror" aria-hidden="true">
              {value || "0"}
            </span>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 6))}
              onBlur={() => setValue((v) => (v === "" || v === "0" ? "1" : v))}
            />
          </span>
        </label>
        , allok se paga con{" "}
        <strong>
          <span data-pen="underline">
            {n} {n === 1 ? "cliente" : "clientes"}
          </span>
        </strong>{" "}
        al mes.
      </p>
      <div className="pen-presets" role="group" aria-label="Probar con otro monto">
        {PRESETS.map((p) => (
          <button key={p} type="button" aria-pressed={value === String(p)} onClick={() => setValue(String(p))}>
            US${p}
          </button>
        ))}
      </div>
      <p className="pen-payoff-note">
        Es US${ALLOK_PRICE} dividido entre lo que te deja un cliente. Todo lo demás que traiga ese mes es tuyo.
      </p>
    </div>
  );
}
