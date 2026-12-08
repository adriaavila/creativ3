"use client";

import { useEffect, useRef, useState } from "react";
import { REGISTER_URL, TALK_URL, nameFromWebsite, registerWithDemo } from "@/lib/pen-product";

/**
 * «Tu turno» de la portada del producto: el dueño pega la web de su negocio y
 * el motor de «Arma tu demo» (`/api/demo/crear`) le arma un agente que ya la
 * conoce. Le escribe aquí mismo (`/api/demo/<slug>/chat`) y, si le gusta, el
 * registro del CRM nace con lo que la demo aprendió.
 *
 * Camino infeliz: si la web no se deja leer, hay límite o el modelo no
 * contesta, la página dice qué pasó y deja dos salidas (crear la cuenta o
 * escribirle a Adrián). Nadie se queda con un error en la mano.
 */

type Msg = { role: "user" | "assistant"; content: string };
type Learned = { name: string; services: number; priced: number; hours: boolean; address: boolean };
type Phase = "idle" | "building" | "ready" | "failed";

const BUILDING = ["Abriendo tu web", "Leyendo servicios y precios", "Buscando horarios y dirección", "Armando a tu agente"];
const SUGGESTIONS = ["¿Qué servicios tienen?", "¿Qué horarios tienen?", "Quiero agendar"];
const GENERIC = "No pudimos armar tu agente ahora. Crea tu cuenta y pruébalo ahí, o escríbeme y lo armo contigo.";

type Props = {
  /** La variante de /prototipos que lo muestra: viaja al registro para saber qué página vendió. */
  campaign?: string;
  /** El registro sin demo (la salida cuando no se pudo armar). */
  registerHref?: string;
  /** «hero»: el campo es la portada (la variante «Empieza gratis»). */
  size?: "hero";
};

export default function PenDemo({ campaign, registerHref = REGISTER_URL, size }: Props = {}) {
  const [site, setSite] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [slug, setSlug] = useState("");
  const [learned, setLearned] = useState<Learned | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);

  // Mientras arma, los pasos avanzan solos: son ~30 segundos y el silencio parece un cuelgue.
  useEffect(() => {
    if (phase !== "building") return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, BUILDING.length - 1)), 6000);
    return () => clearInterval(id);
  }, [phase]);

  // La hoja cambió de alto: la línea vuelve a medir la página.
  useEffect(() => {
    const root = sheet.current?.closest(".pen") ?? document.querySelector(".pen");
    root?.dispatchEvent(new CustomEvent("pen:redraw", { detail: phase === "ready" ? sheet.current : null }));
  }, [phase]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs, typing]);

  async function build() {
    const website = site.trim();
    const name = nameFromWebsite(website);
    if (!name || phase === "building") {
      if (!name) {
        setError("Escribe la web de tu negocio, por ejemplo minegocio.com.");
        setPhase("failed");
      }
      return;
    }
    setPhase("building");
    setStep(0);
    setError("");
    try {
      const res = await fetch("/api/demo/crear", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ website, name }),
      });
      const data = (await res.json().catch(() => null)) as { slug?: string; error?: { message?: string } } | null;
      if (!res.ok || !data?.slug) {
        setError(data?.error?.message ?? GENERIC);
        setPhase("failed");
        return;
      }
      // Lo que aprendió es un extra: si no llega, el chat igual funciona.
      const profile = (await fetch(`/api/demo/${data.slug}/perfil`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)) as {
        businessName?: string;
        profile?: { services?: { price?: string | null }[]; hours?: unknown[]; address?: string | null };
      } | null;
      const services = profile?.profile?.services ?? [];
      const business = profile?.businessName ?? name;
      setSlug(data.slug);
      setLearned({
        name: business,
        services: services.length,
        priced: services.filter((s) => s.price).length,
        hours: (profile?.profile?.hours ?? []).length > 0,
        address: Boolean(profile?.profile?.address),
      });
      setMsgs([{ role: "assistant", content: `¡Hola! Soy el asistente de ${business}. ¿En qué te puedo ayudar?` }]);
      setPhase("ready");
    } catch {
      setError(GENERIC);
      setPhase("failed");
    }
  }

  async function send(value: string) {
    const content = value.trim().slice(0, 600);
    if (!content || typing || !slug) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next);
    setText("");
    setTyping(true);
    let reply = "Perdón, no me llegó bien el mensaje. ¿Lo intentamos de nuevo?";
    try {
      // El saludo es de la página, no del modelo: no viaja. El servidor acepta hasta 12 mensajes.
      const res = await fetch(`/api/demo/${slug}/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1).slice(-12) }),
      });
      const data = (await res.json().catch(() => null)) as { reply?: string } | null;
      if (data?.reply) reply = data.reply;
    } catch {
      // Se queda la línea amable de arriba.
    }
    setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    setTyping(false);
  }

  const asked = msgs.some((m) => m.role === "user");
  const facts = learned
    ? [
        learned.services > 0 ? `${learned.services} ${learned.services === 1 ? "servicio" : "servicios"}` : null,
        learned.priced > 0 ? `${learned.priced} con precio` : null,
        learned.hours ? "tus horarios" : null,
        learned.address ? "tu dirección" : null,
      ].filter(Boolean)
    : [];

  return (
    <div className={size === "hero" ? "pen-turn-work is-hero" : "pen-turn-work"}>
      <form
        className="pen-form"
        // Como portada, la línea rodea el formulario entero: llega por un costado y no cruza lo que escribiste.
        data-pen={size === "hero" ? "wrap" : undefined}
        onSubmit={(e) => {
          e.preventDefault();
          void build();
        }}
      >
        <div className="pen-field" data-pen={size === "hero" ? undefined : "rule"}>
          <label className="pen-label" htmlFor="pen-site">
            La web de tu negocio
          </label>
          <input
            id="pen-site"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={300}
            value={site}
            onChange={(e) => setSite(e.target.value)}
            placeholder="minegocio.com"
          />
        </div>
        <div className="pen-form-row">
          <button className="pen-btn" type="submit" disabled={phase === "building" || site.trim().length < 3}>
            {phase === "building" ? "Armando…" : phase === "ready" ? "Armar con otra web" : "Armar mi agente"}
          </button>
          <p className="pen-fine">Gratis, sin cuenta. Tarda unos 30 segundos. Solo lee lo que tu web ya dice en público.</p>
        </div>
      </form>

      {phase === "idle" ? (
        <div className="pen-sheet is-empty" aria-hidden="true">
          <p className="pen-label">Todavía no hay agente</p>
          <p className="pen-sheet-note">Aquí aparece el tuyo, ya sabiendo lo que dice tu web. Le escribes como si fueras un cliente.</p>
        </div>
      ) : null}

      {phase === "building" ? (
        <div className="pen-sheet" role="status" aria-live="polite">
          <p className="pen-label">Armando a tu agente</p>
          <p className="pen-sheet-note pen-pulse">{BUILDING[step]}…</p>
        </div>
      ) : null}

      {phase === "failed" ? (
        <div className="pen-sheet" role="status">
          <p className="pen-label">No se pudo esta vez</p>
          <p className="pen-sheet-note">{error || GENERIC}</p>
          <div className="pen-outs">
            <a className="pen-btn" href={registerHref}>
              Crear mi cuenta gratis
            </a>
            <a className="pen-link" href={TALK_URL} target="_blank" rel="noopener noreferrer">
              Escribirle a Adrián
            </a>
          </div>
        </div>
      ) : null}

      {phase === "ready" && learned ? (
        <div className="pen-sheet" ref={sheet}>
          <p className="pen-label">Armado con tu web</p>
          <h3 className="pen-result is-small">
            <span data-pen="underline">Este es el agente de {learned.name}.</span>
          </h3>
          {facts.length > 0 ? <p className="pen-fine">De tu web aprendió: {facts.join(", ")}. Lo que no está ahí, no lo inventa.</p> : null}

          <div className="pen-chat is-live" data-pen="wrap">
            <div className="pen-chat-log" ref={log} aria-live="polite">
              {msgs.map((m, i) => (
                <p key={i} className={m.role === "user" ? "pen-bubble is-patient" : "pen-bubble is-agent"}>
                  {m.content}
                </p>
              ))}
              {typing ? <p className="pen-bubble is-agent pen-pulse">Escribiendo…</p> : null}
            </div>
            {!asked ? (
              <ul className="pen-examples" aria-label="Preguntas para empezar">
                {SUGGESTIONS.map((q) => (
                  <li key={q}>
                    <button type="button" onClick={() => void send(q)}>
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <form
              className="pen-chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                void send(text);
              }}
            >
              <label className="pen-sr" htmlFor="pen-chat-text">
                Escríbele como si fueras un cliente
              </label>
              <input
                id="pen-chat-text"
                type="text"
                maxLength={600}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Escríbele como si fueras un cliente"
              />
              <button className="pen-btn is-small" type="submit" disabled={typing || text.trim().length === 0}>
                Enviar
              </button>
            </form>
          </div>

          <div className="pen-outs">
            <a className="pen-btn" href={registerWithDemo(slug, learned.name, campaign)}>
              Ponerlo en mi WhatsApp
            </a>
            <p className="pen-fine">7 días gratis, sin tarjeta. Tu cuenta nace con lo que este agente ya aprendió.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
