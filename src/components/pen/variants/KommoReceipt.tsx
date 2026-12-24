"use client";

import { useEffect, useRef, useState } from "react";
import { ALLOK_PRICE, KOMMO, MAX_SEATS, MIN_SEATS, kommoReceipt, usd } from "@/lib/pen-variants";

/**
 * «La factura»: lo que Kommo Avanzado te pide para empezar con tu equipo,
 * renglón por renglón, y la línea lo tacha. Debajo, la de allok. Quien visita
 * cambia cuántas personas son y la cuenta se rehace con lo que Kommo publica.
 */
export default function KommoReceipt() {
  const [people, setPeople] = useState(3);
  const r = kommoReceipt(people);
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Los renglones cambian de ancho: la línea vuelve a medir.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    box.current?.closest(".pen")?.dispatchEvent(new CustomEvent("pen:redraw", { detail: null }));
  }, [r.seats]);

  const persons = r.seats === 1 ? "persona" : "personas";

  return (
    <div className="pen-bill" ref={box}>
      <section className="pen-receipt" aria-labelledby="pen-receipt-title">
        <header className="pen-receipt-head">
          <p id="pen-receipt-title" className="pen-receipt-brand">
            Kommo {KOMMO.plan}
          </p>
          <div className="pen-stepper" role="group" aria-label="Personas en tu equipo">
            <button type="button" onClick={() => setPeople(r.seats - 1)} disabled={r.seats <= MIN_SEATS} aria-label="Una persona menos">
              −
            </button>
            <output aria-live="polite">
              {r.seats} {persons}
            </output>
            <button type="button" onClick={() => setPeople(r.seats + 1)} disabled={r.seats >= MAX_SEATS} aria-label="Una persona más">
              +
            </button>
          </div>
        </header>
        <ul className="pen-receipt-lines">
          <li>
            <span data-pen="strike" data-pen-from="left">
              <span>
                {r.seats} {persons} × {usd(KOMMO.perSeat)} al mes
              </span>
              <span>{usd(r.monthly)}</span>
            </span>
          </li>
          <li>
            <span data-pen="strike" data-pen-from="left">
              <span>Mínimo {KOMMO.months} meses, por adelantado</span>
              <span>× {KOMMO.months}</span>
            </span>
          </li>
          <li>
            <span data-pen="strike" data-pen-from="left">
              <span>Respuestas de IA al mes</span>
              <span>cerca de {r.replies.toLocaleString("en-US")}</span>
            </span>
          </li>
          <li>
            <span data-pen="strike" data-pen-from="left">
              <span>Configuración</span>
              <span>la cotiza un partner</span>
            </span>
          </li>
        </ul>
        <p className="pen-receipt-total">
          <span data-pen="strike" data-pen-from="left">
            <span>Para empezar</span>
            <span>{usd(r.upfront)}</span>
          </span>
        </p>
      </section>

      <section className="pen-receipt is-allok" aria-labelledby="pen-allok-title">
        <header className="pen-receipt-head">
          <p id="pen-allok-title" className="pen-receipt-brand">
            allok
          </p>
          <p className="pen-receipt-who">Hasta 3 personas</p>
        </header>
        <p className="pen-receipt-price">
          <span data-pen="underline">US${ALLOK_PRICE} al mes</span>
        </p>
        <p className="pen-receipt-note">
          Mes a mes. Configuración gratis, la hago yo. Respuestas del agente incluidas. Los primeros 7 días, gratis y sin tarjeta.
        </p>
      </section>
    </div>
  );
}
