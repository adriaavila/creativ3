"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import {
  clientsToPay,
  KOMMO,
  kommoReceipt,
  MAX_SEATS,
  usd,
  V_BENTO_HEAD,
  V_CHAT,
  V_FACTS,
  V_FAQS,
  V_HERO,
  V_ISLAND,
  V_PRICE,
  V_STEPS,
  V_TRACE,
  V_VOICE_TRANSCRIPT,
} from "@/lib/proto-vende";
import { FRAME_INBOX, FRAME_TONE, FRAME_VOICE } from "@/lib/pen-site";
import { Magnetic, Odometer, stepSpring, FOLLOW, useReducedMotion, useSeen } from "./motion";

type Links = { register: string; human: string; login: string };

export default function Vende({ links }: { links: Links }) {
  return (
    <div className="vx" lang="es">
      <Nav links={links} />
      <main>
        <Hero links={links} />
        <Facts />
        <Scene />
        <Bento />
        <Calculator />
        <Steps />
        <Price links={links} />
        <Faq />
        <Final links={links} />
      </main>
      <footer className="vx-foot">
        <span className="vx-foot-mark">
          <WordmarkSvg />
        </span>
        <span>allok · hecho por Adrián Ávila</span>
        <span className="vx-foot-links">
          <Link href="/es/privacidad">Privacidad</Link>
          <Link href="/es/terminos">Términos</Link>
          <a href="/llms.txt">Para agentes de IA</a>
        </span>
      </footer>
    </div>
  );
}

// ── Menú ─────────────────────────────────────────────────────────────────

function Nav({ links }: { links: Links }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={scrolled ? "vx-nav is-scrolled" : "vx-nav"}>
      <a className="vx-logo" href="#top" aria-label="allok, inicio">
        <WordmarkSvg />
      </a>
      <nav className="vx-nav-links" aria-label="Secciones">
        <a href="#escena">Producto</a>
        <a href="#cuenta">La cuenta</a>
        <a href="#precio">Precio</a>
        <a href="#preguntas">Preguntas</a>
      </nav>
      <div className="vx-nav-end">
        <a className="vx-nav-login" href={links.login}>
          Entrar
        </a>
        <a className="vx-btn is-sm" href={links.register}>
          Empieza gratis
        </a>
      </div>
    </header>
  );
}

// ── Portada: las dos manos y la isla entre los dedos ─────────────────────

function Hero({ links }: { links: Links }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % V_ISLAND.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Las manos siguen al puntero, cada una a su profundidad (resorte `follow`).
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const sx = { x: 0, v: 0 };
    const sy = { x: 0, v: 0 };
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      stepSpring(sx, tx, FOLLOW, dt);
      stepSpring(sy, ty, FOLLOW, dt);
      el.style.setProperty("--px", sx.x.toFixed(4));
      el.style.setProperty("--py", sy.x.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section className="vx-hero" id="top" aria-labelledby="vx-title">
      <div className="vx-hero-glow" aria-hidden="true" />
      <div className="vx-hero-copy">
        <p className="vx-tag">
          <span className="vx-tag-dot" aria-hidden="true" />
          <span className="vx-tag-long">{V_HERO.tag}</span>
          <span className="vx-tag-short">Agente de IA · API oficial de WhatsApp</span>
        </p>
        <h1 id="vx-title" className="vx-display">
          {V_HERO.title} <em>{V_HERO.titleEm}</em>
        </h1>
        <p className="vx-lead">{V_HERO.lead}</p>
        <div className="vx-ctas">
          <Magnetic href={links.register} className="vx-btn is-big">
            {V_HERO.cta}
            <Arrow />
          </Magnetic>
          <a className="vx-btn is-ghost is-big" href={links.human} target="_blank" rel="noopener noreferrer">
            {V_HERO.human}
          </a>
        </div>
        <ul className="vx-fine">
          {V_HERO.fine.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>

      <div className="vx-hands" ref={stage} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- recortes con alfa, ya optimizados */}
        <img className="vx-hand is-human" src="/hero/mano-humana.webp" srcSet="/hero/mano-humana-768.webp 768w, /hero/mano-humana.webp 1536w" sizes="(max-width: 760px) 60vw, 46vw" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element -- recortes con alfa, ya optimizados */}
        <img className="vx-hand is-machine" src="/hero/mano-maquina.webp" srcSet="/hero/mano-maquina-768.webp 768w, /hero/mano-maquina.webp 1536w" sizes="(max-width: 760px) 60vw, 46vw" alt="" />
        <div className="vx-spark" />
        <div className="vx-island" data-step={V_ISLAND[step]!.id}>
          {V_ISLAND.map((s, i) => (
            <div key={s.id} className={i === step ? "vx-island-row is-on" : "vx-island-row"}>
              <span className={`vx-island-icon is-${s.icon}`}>
                <IslandIcon kind={s.icon} />
              </span>
              <span className="vx-island-text">
                <strong>{s.title}</strong>
                <small>{s.note}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IslandIcon({ kind }: { kind: string }) {
  if (kind === "dots")
    return (
      <span className="vx-dots">
        <i />
        <i />
        <i />
      </span>
    );
  const d =
    kind === "msg"
      ? "M4 5h16v11H8l-4 4z"
      : kind === "cal"
        ? "M5 6h14v13H5z M5 10h14 M9 4v4 M15 4v4 M9 14l2 2 4-4"
        : "M6 16V11a6 6 0 1 1 12 0v5l2 2H4z M10 20h4";
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className="vx-arrow" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function Facts() {
  return (
    <section className="vx-facts" aria-label="Lo que siempre es verdad">
      <div className="vx-facts-track">
        {[...V_FACTS, ...V_FACTS].map((f, i) => (
          <span key={i} aria-hidden={i >= V_FACTS.length ? "true" : undefined}>
            <Check />
            {f}
          </span>
        ))}
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

// ── La escena: el chat de Mateo y el rastro de cómo decidió ──────────────

/** Qué se ve en cada paso: cuántos mensajes y si el agente está escribiendo. */
const BEATS = [
  { shown: 1, typing: false, ms: 1500 },
  { shown: 1, typing: true, ms: 1700 },
  { shown: 2, typing: false, ms: 2200 },
  { shown: 3, typing: false, ms: 1400 },
  { shown: 3, typing: true, ms: 1500 },
  { shown: 4, typing: false, ms: 2000 },
  { shown: 5, typing: false, ms: 1300 },
  { shown: 5, typing: true, ms: 1500 },
  { shown: 6, typing: false, ms: 6000 },
] as const;

function Scene() {
  const reduced = useReducedMotion();
  const [ref, seen] = useSeen<HTMLElement>();
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(true);
  const chatRef = useRef<HTMLDivElement>(null);
  const b = reduced ? BEATS[BEATS.length - 1]! : BEATS[beat]!;

  useEffect(() => {
    if (!seen || reduced || !playing) return;
    const id = window.setTimeout(() => setBeat((x) => (x + 1) % BEATS.length), BEATS[beat]!.ms);
    return () => window.clearTimeout(id);
  }, [seen, reduced, playing, beat]);

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [b.shown, b.typing, reduced]);

  const clock = b.shown >= 3 ? "23:48" : "23:47";
  const handoff = b.shown >= 6;

  return (
    <section className="vx-section" id="escena" ref={ref} aria-labelledby="escena-title">
      <header className="vx-head">
        <p className="vx-label">Una noche en Escuela Sol · Ejemplo</p>
        <h2 id="escena-title" className="vx-h2">
          <span className="vx-nowrap">
            Son las <Odometer value={clock} className="is-clock" />.
          </span>{" "}
          <em>Tu agente ya está contestando.</em>
        </h2>
        <p className="vx-sub">Mira una conversación de principio a fin, y al lado, por qué contestó lo que contestó.</p>
      </header>

      <div className="vx-window">
        <div className="vx-window-bar">
          <span className="vx-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="vx-window-title">Bandeja · Escuela Sol</span>
          <button type="button" className="vx-play" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
            {playing ? "Pausar" : "Seguir"}
          </button>
          <button
            type="button"
            className="vx-play"
            onClick={() => {
              setBeat(0);
              setPlaying(true);
            }}
          >
            Repetir
          </button>
        </div>
        <div className="vx-window-body">
          <div className="vx-chat">
            <div className="vx-chat-head">
              <span className="vx-avatar">M</span>
              <span>
                <strong>Mamá de Mateo</strong>
                <small>{b.typing ? "tu agente está escribiendo…" : "en línea"}</small>
              </span>
              <span className={handoff ? "vx-chip is-you" : "vx-chip is-agent"}>{handoff ? "Te necesita" : "Contesta el agente"}</span>
            </div>
            <div className="vx-chat-scroll" ref={chatRef}>
              {V_CHAT.slice(0, b.shown).map((m, i) => (
                <div key={i} className={`vx-bubble is-${m.from}`}>
                  {m.voice ? (
                    <span className="vx-voice">
                      <span className="vx-voice-play" aria-hidden="true" />
                      <span className="vx-voice-wave" aria-hidden="true">
                        {Array.from({ length: 22 }, (_, k) => (
                          <i key={k} style={{ ["--h" as string]: `${30 + ((k * 37) % 70)}%` }} />
                        ))}
                      </span>
                      <small>{m.voice}</small>
                      <em className="vx-voice-text">«{V_VOICE_TRANSCRIPT}»</em>
                    </span>
                  ) : (
                    m.text
                  )}
                  <time>{m.time}</time>
                </div>
              ))}
              {b.typing ? (
                <div className="vx-bubble is-agente is-typing" aria-label="El agente está escribiendo">
                  <span className="vx-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              ) : null}
              {handoff ? <p className="vx-handoff">No lo sabía: te pasó la conversación y te avisó al celular</p> : null}
            </div>
          </div>

          <aside className="vx-trace" aria-label="Cómo decidió el agente">
            <p className="vx-trace-title">Cómo decidió</p>
            <ol>
              {V_TRACE.map((t, i) => {
                const on = b.shown > t.at;
                return (
                  <li key={i} className={on ? "is-on" : undefined}>
                    <span className="vx-trace-dot" aria-hidden="true" />
                    <strong>{t.title}</strong>
                    <span>{t.body}</span>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

// ── Bento: cada tarjeta viva ──────────────────────────────────────────────

function Bento() {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <section className={seen ? "vx-section vx-bento-wrap is-seen" : "vx-section vx-bento-wrap"} ref={ref} aria-labelledby="bento-title">
      <header className="vx-head">
        <p className="vx-label">{V_BENTO_HEAD.label}</p>
        <h2 id="bento-title" className="vx-h2">
          {V_BENTO_HEAD.title} <em>{V_BENTO_HEAD.titleEm}</em>
        </h2>
      </header>
      <div className="vx-bento">
        <article className="vx-card is-voice" style={{ ["--n" as string]: 0 }}>
          <div className="vx-card-art">
            <div className="vx-eq" aria-hidden="true">
              {Array.from({ length: 28 }, (_, k) => (
                <i key={k} style={{ ["--k" as string]: k }} />
              ))}
            </div>
            <p className="vx-typed">«{FRAME_VOICE.voice.transcript}»</p>
          </div>
          <h3>Oye notas de voz y mira fotos</h3>
          <p>Contesta lo que le dijeron, no solo lo que le escribieron.</p>
        </article>

        <article className="vx-card is-tone" style={{ ["--n" as string]: 1 }}>
          <div className="vx-card-art">
            <span className="vx-file">
              <FileIcon /> {FRAME_TONE.file}
            </span>
            <ul className="vx-learned">
              {FRAME_TONE.learned.map((l, i) => (
                <li key={l.label} style={{ ["--i" as string]: i }}>
                  <small>{l.label}</small>
                  {l.value}
                </li>
              ))}
            </ul>
          </div>
          <h3>Habla como tú</h3>
          <p>Lee tus chats exportados y aprende tus precios y tu tono. {FRAME_TONE.privacy}.</p>
        </article>

        <article className="vx-card is-inbox" style={{ ["--n" as string]: 2 }}>
          <div className="vx-card-art">
            <ul className="vx-rows">
              {FRAME_INBOX.rows.map((r, i) => (
                <li key={r.name} style={{ ["--i" as string]: i }}>
                  <span className="vx-avatar is-sm">{r.name[0]}</span>
                  <span className="vx-row-text">
                    <strong>{r.name}</strong>
                    <small>{r.text}</small>
                  </span>
                  <span className={`vx-chip is-${r.state}`}>{r.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <h3>Un WhatsApp, hasta 3 personas</h3>
          <p>Tú y dos personas más en la misma bandeja. El agente se hace a un lado cuando alguien toma la conversación.</p>
        </article>

        <article className="vx-card is-agenda" style={{ ["--n" as string]: 3 }}>
          <div className="vx-card-art">
            <Agenda />
          </div>
          <h3>Agenda sin cruzarse</h3>
          <p>Ofrece tus horarios libres y ve tu Google Calendar.</p>
        </article>

        <article className="vx-card is-push" style={{ ["--n" as string]: 4 }}>
          <div className="vx-card-art">
            <div className="vx-notif">
              <span className="vx-notif-app">
                <WordmarkSvg />
              </span>
              <span>
                <strong>Cita agendada</strong>
                <small>Mateo · sábado 10:00 · la agendó tu agente</small>
              </span>
            </div>
            <div className="vx-notif is-second">
              <span className="vx-notif-app">
                <WordmarkSvg />
              </span>
              <span>
                <strong>Te necesita</strong>
                <small>¿Tiene que llevar su guitarra?</small>
              </span>
            </div>
          </div>
          <h3>Te avisa al celular</h3>
          <p>Cuando agenda una cita o cuando te pasa una conversación. A las 19:00, el resumen del día.</p>
        </article>
      </div>
    </section>
  );
}

function Agenda() {
  const days = ["L", "M", "M", "J", "V", "S"];
  const busy = new Set([1, 4, 8, 13, 15]);
  const free = [9, 17];
  const [pick, setPick] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setPick((p) => (p + 1) % free.length), 2200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `free` es fijo
  }, [reduced]);
  const cell = free[pick]!;
  return (
    <div className="vx-cal" style={{ ["--cx" as string]: cell % 6, ["--cy" as string]: Math.floor(cell / 6) }}>
      {days.map((d, i) => (
        <span key={i} className="vx-cal-day">
          {d}
        </span>
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} className={busy.has(i) ? "vx-cal-cell is-busy" : free.includes(i) ? "vx-cal-cell is-free" : "vx-cal-cell"} />
      ))}
      <span className="vx-cal-pill" aria-hidden="true" />
    </div>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 2h5l3 3v9H4z M9 2v3h3" />
    </svg>
  );
}

// ── La cuenta: cuántos clientes pagan allok ───────────────────────────────

function Calculator() {
  const [value, setValue] = useState(40);
  const n = clientsToPay(value);
  return (
    <section className="vx-section vx-calc" id="cuenta" aria-labelledby="cuenta-title">
      <div className="vx-calc-card">
        <div>
          <p className="vx-label">La cuenta</p>
          <h2 id="cuenta-title" className="vx-h2">
            ¿Cuánto te deja <em>un cliente?</em>
          </h2>
          <label className="vx-slider">
            <span className="vx-slider-value">
              <Odometer value={usd(value)} />
            </span>
            <input type="range" min={10} max={500} step={5} value={value} onChange={(e) => setValue(Number(e.target.value))} aria-label="Lo que te deja un cliente, en dólares" />
            <span className="vx-slider-ends" aria-hidden="true">
              <span>US$10</span>
              <span>US$500</span>
            </span>
          </label>
        </div>
        <div className="vx-calc-out" aria-live="polite">
          <p className="vx-calc-big">
            <Odometer value={String(n)} />
          </p>
          <p className="vx-calc-line">
            {n === 1 ? "cliente al mes que el agente no deje en visto" : "clientes al mes que el agente no deje en visto"} y allok ya se pagó solo.
          </p>
          <p className="vx-fine-print">US$99 ÷ lo que te deja un cliente. Sin promesas: la cuenta la haces tú.</p>
        </div>
      </div>
    </section>
  );
}

// ── Cómo empiezas ─────────────────────────────────────────────────────────

function Steps() {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <section className={seen ? "vx-section is-seen" : "vx-section"} ref={ref} aria-labelledby="pasos-title">
      <header className="vx-head">
        <p className="vx-label">Cómo empiezas</p>
        <h2 id="pasos-title" className="vx-h2">
          Primero lo pruebas. <em>Después conectas WhatsApp.</em>
        </h2>
      </header>
      <ol className="vx-steps">
        {V_STEPS.map((s, i) => (
          <li key={s.n} style={{ ["--n" as string]: i }}>
            <span className="vx-step-n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ── Precio, con la factura de Kommo al lado ───────────────────────────────

function Price({ links }: { links: Links }) {
  const [seats, setSeats] = useState(3);
  const [side, setSide] = useState<"allok" | "kommo">("allok");
  const k = kommoReceipt(seats);
  return (
    <section className="vx-section" id="precio" aria-labelledby="precio-title">
      <header className="vx-head">
        <p className="vx-label">{V_PRICE.label}</p>
        <h2 id="precio-title" className="vx-h2">
          {V_PRICE.title} <em>{V_PRICE.titleEm}</em>
        </h2>
      </header>
      <div className="vx-price">
        <article className="vx-price-card">
          <div className="vx-seg" role="tablist" aria-label="Comparar" data-side={side}>
            <span className="vx-seg-pill" aria-hidden="true" />
            <button type="button" role="tab" aria-selected={side === "allok"} onClick={() => setSide("allok")}>
              allok
            </button>
            <button type="button" role="tab" aria-selected={side === "kommo"} onClick={() => setSide("kommo")}>
              Kommo {KOMMO.plan}
            </button>
          </div>

          <div className="vx-seats">
            <span>Personas en tu equipo</span>
            <span className="vx-stepper">
              <button type="button" onClick={() => setSeats((s) => Math.max(1, s - 1))} aria-label="Una persona menos" disabled={seats <= 1}>
                −
              </button>
              <Odometer value={String(seats)} />
              <button type="button" onClick={() => setSeats((s) => Math.min(MAX_SEATS, s + 1))} aria-label="Una persona más" disabled={seats >= MAX_SEATS}>
                +
              </button>
            </span>
          </div>

          <div className="vx-price-swap">
            <div className={side === "allok" ? "vx-price-side is-on" : "vx-price-side"} aria-hidden={side !== "allok"}>
              <p className="vx-price-amount">
                <Odometer value="US$99" />
                <small>al mes</small>
              </p>
              <p className="vx-price-note">Mes a mes. Las respuestas del agente, incluidas. Configuración gratis.</p>
            </div>
            <div className={side === "kommo" ? "vx-price-side is-on" : "vx-price-side"} aria-hidden={side !== "kommo"}>
              <p className="vx-price-amount is-kommo">
                <Odometer value={usd(k.upfront)} />
                <small>antes de empezar</small>
              </p>
              <p className="vx-price-note">
                {usd(KOMMO.perSeat)} por persona al mes, {KOMMO.months} meses adelantados. Su IA trae unas {k.replies.toLocaleString("en-US")} respuestas al mes; después, créditos aparte.
              </p>
            </div>
          </div>

          <Magnetic href={links.register} className="vx-btn is-big is-wide">
            {V_HERO.cta}
            <Arrow />
          </Magnetic>
          <p className="vx-fine-print is-center">7 días gratis, sin tarjeta. 30 días de garantía.</p>
          <p className="vx-sources">
            Kommo, consultado el 8 de diciembre de 2026:{" "}
            {KOMMO.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 ? " · " : ""}
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        </article>
        <ul className="vx-includes">
          {V_PRICE.includes.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <Check />
              {x}
            </li>
          ))}
          <li className="vx-custom">
            <strong>¿Necesitas algo a tu medida?</strong>
            <span>El agente conectado a tu sistema y tus datos. Empieza con un diagnóstico gratis.</span>
            <a href={links.human} target="_blank" rel="noopener noreferrer">
              Habla con un agente
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

// ── Preguntas ─────────────────────────────────────────────────────────────

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="vx-section" id="preguntas" aria-labelledby="preguntas-title">
      <header className="vx-head">
        <p className="vx-label">Preguntas</p>
        <h2 id="preguntas-title" className="vx-h2">
          Lo que preguntan antes de <em>empezar.</em>
        </h2>
      </header>
      <div className="vx-faq">
        {V_FAQS.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={on ? "vx-faq-item is-open" : "vx-faq-item"}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? null : i)}>
                  {f.q}
                  <span className="vx-faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="vx-faq-a" id={`faq-${i}`} role="region">
                <p>{f.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Final({ links }: { links: Links }) {
  return (
    <section className="vx-final" aria-labelledby="final-title">
      <div className="vx-hero-glow is-final" aria-hidden="true" />
      <h2 id="final-title" className="vx-display is-final">
        Te <em>toca.</em>
      </h2>
      <p className="vx-lead">Pega tu web, escríbele como cliente y enciéndelo cuando te guste cómo contesta.</p>
      <div className="vx-ctas is-center">
        <Magnetic href={links.register} className="vx-btn is-big">
          {V_HERO.cta}
          <Arrow />
        </Magnetic>
        <a className="vx-btn is-ghost is-big" href={links.human} target="_blank" rel="noopener noreferrer">
          {V_HERO.human}
        </a>
      </div>
    </section>
  );
}
