"use client";

import { useId, useState } from "react";
import { metaMonthlyCost, usd } from "@/lib/plans";
import type { ProductCopy, ProductLocale } from "@/lib/producto";

/**
 * Lo que Meta le cobra aparte al negocio. Vivía en /precio; desde el 25 de diciembre de 2026 los planes y
 * los cobros están solo en /crm (Adrián: «allok.fun es aparte»). Va plegada para no alargar la página.
 */
export default function CostoMeta({ locale, t }: { locale: ProductLocale; t: ProductCopy["plans"]["meta"] }) {
  const id = useId();
  const [inquiries, setInquiries] = useState(500);
  const [ads, setAds] = useState(30);
  const r = metaMonthlyCost({ consultas: inquiries, repliesPerConsulta: 5, adsShare: ads / 100 });
  const n = (x: number) => x.toLocaleString(locale === "en" ? "en-US" : "es-BO");
  return (
    <details className="pd-cost" id="cobro-meta">
      <summary>
        {t.summary}
        <span aria-hidden="true" />
      </summary>
      <p className="pd-cost-body">{t.body}</p>
      <div className="pd-cost-grid">
        <div>
          <label htmlFor={`${id}c`}>
            {t.inquiries} <b>{n(inquiries)}</b>
          </label>
          <input id={`${id}c`} type="range" min={50} max={3000} step={50} value={inquiries} onChange={(e) => setInquiries(Number(e.target.value))} />
          <label htmlFor={`${id}a`}>
            {t.ads} <b>{ads}%</b>
          </label>
          <input id={`${id}a`} type="range" min={0} max={100} step={5} value={ads} onChange={(e) => setAds(Number(e.target.value))} />
        </div>
        <output htmlFor={`${id}c ${id}a`}>
          <strong>US{usd(r.cost)}</strong> {t.unit}
          <small>{t.result.replace("{n}", n(r.billable)).replace("{usd}", `US${usd(r.avoided)}`)}</small>
        </output>
      </div>
      <p className="pd-cost-note">{t.note}</p>
    </details>
  );
}
