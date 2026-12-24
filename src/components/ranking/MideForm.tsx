"use client";

import { useState } from "react";
import { registroDesde } from "@/lib/ranking";

type Estado = { kind: "idle" } | { kind: "enviando" } | { kind: "listo" } | { kind: "error"; msg: string };

const MENSAJES: Record<string, string> = {
  negocio: "Escribe el nombre de tu negocio.",
  ciudad: "Escribe tu ciudad.",
  whatsapp: "Revisa el número: con código de país, solo dígitos.",
  email: "Revisa el correo.",
  permiso: "Marca la casilla para que podamos escribirte.",
  rate_limited: "Ya recibimos varias desde aquí. Prueba mañana.",
};

export default function MideForm() {
  const [estado, setEstado] = useState<Estado>({ kind: "idle" });

  if (estado.kind === "listo") {
    return (
      <div role="status">
        <p className="pen-answer-note">
          Listo. En los próximos 7 días te escribimos una vez por WhatsApp, a una hora al azar. Contesta como siempre: después te
          llega tu nota.
        </p>
        <div className="pen-cta-row">
          <a className="pen-btn is-big" href={registroDesde("mide")}>
            Prueba allok 7 días gratis
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      className="pen-form-row"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setEstado({ kind: "enviando" });
        const res = await fetch("/api/mide-tu-negocio", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            negocio: f.get("negocio"),
            ciudad: f.get("ciudad"),
            whatsapp: f.get("whatsapp"),
            email: f.get("email") ?? "",
            permiso: f.get("permiso") === "on",
          }),
        }).catch(() => null);
        if (res?.ok) return setEstado({ kind: "listo" });
        const body = (await res?.json().catch(() => null)) as { error?: { code?: string; field?: string } } | null;
        const key = body?.error?.field || body?.error?.code || "";
        setEstado({ kind: "error", msg: MENSAJES[key] ?? "No se pudo guardar. Prueba otra vez en un rato." });
      }}
    >
      <div className="pen-field" style={{ width: "100%" }}>
        <label htmlFor="mide-negocio" className="pen-label">
          Tu negocio
        </label>
        <input id="mide-negocio" name="negocio" required maxLength={120} placeholder="Clínica Sonrisa" autoComplete="organization" />
      </div>
      <div className="pen-field" style={{ width: "100%" }}>
        <label htmlFor="mide-ciudad" className="pen-label">
          Ciudad
        </label>
        <input id="mide-ciudad" name="ciudad" required maxLength={80} placeholder="Tarija" autoComplete="address-level2" />
      </div>
      <div className="pen-field" style={{ width: "100%" }}>
        <label htmlFor="mide-wa" className="pen-label">
          El WhatsApp del negocio
        </label>
        <input id="mide-wa" name="whatsapp" required inputMode="tel" placeholder="+591 7 000 0000" autoComplete="tel" />
      </div>
      <div className="pen-field" style={{ width: "100%" }}>
        <label htmlFor="mide-email" className="pen-label">
          Correo para mandarte la nota (opcional)
        </label>
        <input id="mide-email" name="email" type="email" maxLength={160} placeholder="tu@negocio.com" autoComplete="email" />
      </div>
      <label className="pen-fine" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <input type="checkbox" name="permiso" required />
        <span>
          Acepto que allok le escriba una vez a este WhatsApp en los próximos 7 días para medir cuánto tarda en responder, y que me
          mande el resultado.
        </span>
      </label>
      <button className="pen-btn is-big" type="submit" disabled={estado.kind === "enviando"}>
        {estado.kind === "enviando" ? "Enviando…" : "Mídeme"}
      </button>
      {estado.kind === "error" && (
        <p className="pen-fine" role="alert">
          {estado.msg}
        </p>
      )}
      <a className="pen-link" href={registroDesde("mide")}>
        O prueba allok 7 días gratis
      </a>
    </form>
  );
}
