"use client";

import { useId, useState } from "react";
import { metaMonthlyCost, usd } from "@/lib/plans";
import "@/components/buenas-manos/agente.css";

/**
 * Lo que Meta le cobra aparte al negocio. Supone 5 respuestas por consulta: el promedio al que apuntamos
 * con el agente. Vivía en /rei; el precio se cuenta entero en una sola página.
 */
export default function CostoMeta() {
  const id = useId();
  const [consultas, setConsultas] = useState(500);
  const [anuncios, setAnuncios] = useState(30);
  const r = metaMonthlyCost({ consultas, repliesPerConsulta: 5, adsShare: anuncios / 100 });
  return (
    <div className="ag-meta">
      <div>
        <label htmlFor={`${id}c`}>
          Consultas al mes <b>{consultas.toLocaleString("es")}</b>
        </label>
        <input id={`${id}c`} type="range" min={50} max={3000} step={50} value={consultas} onChange={(e) => setConsultas(Number(e.target.value))} />
        <label htmlFor={`${id}a`}>
          Llegan desde anuncios <b>{anuncios}%</b>
        </label>
        <input id={`${id}a`} type="range" min={0} max={100} step={5} value={anuncios} onChange={(e) => setAnuncios(Number(e.target.value))} />
      </div>
      <div>
        <output htmlFor={`${id}c ${id}a`}>US{usd(r.cost)}</output>
        <p>
          al mes, facturado por Meta. {r.billable.toLocaleString("es")} respuestas se cobran y los anuncios te ahorran US{usd(r.avoided)}.
        </p>
      </div>
    </div>
  );
}
