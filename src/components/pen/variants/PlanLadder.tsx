"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/contact";
import { PLANS, soldPlans, type Plan } from "@/lib/plans";
import { registerFor, type VariantId } from "@/lib/pen-variants";

// La escalera de planes de /precio, con el cambio mes / año. Adrián la aprobó el
// 19 de diciembre de 2026: Esencial US$49, Completo US$99, Equipo US$199 y A tu
// medida, proyectos desde US$500; el año son 10 meses (2 gratis). Los números salen de
// `plans.ts`, que una prueba ata a lo que cierra el CRM.
//
// Mes a mes, el botón abre el registro del CRM con el plan elegido. Completo entra
// por la prueba sin tarjeta; Esencial y Equipo van directo al pago (Adrián, 2026-12-22),
// y Stripe cobra al terminar los mismos 7 días gratis. El pago anual todavía no está en el registro,
// así que ese botón lleva a WhatsApp, donde se cobra con su link de Stripe.

type Billing = "mes" | "año";

function amount(n: number): string {
  return `US$${n.toLocaleString("en-US")}`;
}

function cta(plan: Plan, billing: Billing, variant: VariantId): { href: string; label: string; note: string | null } {
  if (!plan.appPlan) {
    return { href: whatsappUrl(plan.talkTo ?? "Hola, vengo de allok.fun."), label: "Hablemos", note: "Empieza con un diagnóstico gratis." };
  }
  if (!soldPlans().includes(plan.appPlan)) {
    // El registro del CRM todavía no cobra este plan: se arranca por WhatsApp.
    return {
      href: whatsappUrl(`Hola, Adrián. Vengo de allok.fun. Quiero el plan ${plan.name}${billing === "año" ? " pagando el año" : ""}.`),
      label: "Lo quiero",
      note: "Lo dejamos listo por WhatsApp.",
    };
  }
  if (billing === "año") {
    return {
      href: whatsappUrl(`Hola, Adrián. Vengo de allok.fun. Quiero el plan ${plan.name} pagando el año.`),
      label: "Pagar el año",
      note: "Lo dejamos listo por WhatsApp.",
    };
  }
  const url = new URL(registerFor(variant));
  url.searchParams.set("plan", plan.appPlan);
  if (plan.trialDays) return { href: url.toString(), label: "Empieza gratis", note: `${plan.trialDays} días gratis, sin tarjeta.` };
  url.searchParams.set("pagar", "1");
  return { href: url.toString(), label: `Elegir ${plan.name}`, note: "Dejas tu tarjeta y se cobra al terminar los 7 días gratis." };
}

export default function PlanLadder({ variant }: { variant: VariantId }) {
  const [billing, setBilling] = useState<Billing>("mes");

  return (
    <div className="pen-ladder-box">
      <div className="pen-ladder-switch" role="group" aria-label="Cómo pagas">
        <button type="button" aria-pressed={billing === "mes"} onClick={() => setBilling("mes")}>
          Mes a mes
        </button>
        <button type="button" aria-pressed={billing === "año"} onClick={() => setBilling("año")}>
          Pago anual <span>2 meses gratis</span>
        </button>
      </div>

      <ul className="pen-ladder">
        {PLANS.map((plan) => {
          const c = cta(plan, billing, variant);
          const yearly = billing === "año" && plan.yearlyPrice !== undefined;
          return (
            <li key={plan.key} className={plan.featured ? "is-featured" : undefined}>
              <p className="pen-label">{plan.kicker}</p>
              <h3 className="pen-ladder-name">{plan.name}</h3>
              <p className="pen-ladder-price">
                {plan.from ? <small>desde </small> : null}
                {amount(yearly ? plan.yearlyPrice! : plan.price)}
              </p>
              <p className="pen-ladder-unit">
                {yearly
                  ? `al año, en vez de ${amount(plan.price * 12)}`
                  : plan.appPlan
                    ? "al mes"
                    : "por proyecto"}
              </p>
              <p className="pen-ladder-line">{plan.line}</p>
              <ul className="pen-ladder-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="pen-ladder-cta">
                <a className="pen-btn" href={c.href} {...(c.href.startsWith("https://wa.me") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {c.label}
                </a>
                {c.note ? <p className="pen-ladder-note">{c.note}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
