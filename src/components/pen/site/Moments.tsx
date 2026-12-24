"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import { SITE_REGISTER } from "@/lib/pen-site";
import Guitar from "./Guitar";
import "./moments.css";

const hours = ["10:00", "16:00"] as const;
type Hour = (typeof hours)[number];

const scenes = [
  { day: "Jueves", time: "23:47", title: "La escuela cerró.", emphasis: "El chat sigue abierto." },
  { day: "Jueves", time: "23:48", title: "Un minuto después,", emphasis: "Mateo tiene clase." },
  { day: "Viernes", time: "08:05", title: "Para esto sí", emphasis: "haces falta tú." },
  { day: "Sábado", time: null, title: "Y así suena", emphasis: "su primera clase." },
];

function Message({ from, text, outgoing = false }: { from: string; text: string; outgoing?: boolean }) {
  return (
    <div className={outgoing ? "site-bubble is-agent" : "site-bubble"}>
      <span className="site-bubble-who">{from}</span>
      {text}
    </div>
  );
}

function Calendar({ hour }: { hour: Hour }) {
  return (
    <ol className="mateo-calendar" aria-label="Agenda del sábado">
      {[hours[0], "11:00", hours[1]].map(time => (
        <li key={time}>
          <time>{time}</time>
          {time === hour ? (
            <div className="mateo-booking"><strong>Mateo · Guitarra</strong>Clase de prueba confirmada</div>
          ) : <span>{time === "11:00" ? "Ensayo del grupo" : "Libre"}</span>}
        </li>
      ))}
    </ol>
  );
}

// A short noise burst circulating through a damped delay line models a plucked string.
function strum(audio: AudioContext) {
  const start = audio.currentTime;
  const eMinor = [82.41, 123.47, 164.81, 196, 246.94, 329.63];
  eMinor.forEach((frequency, index) => {
    const rate = audio.sampleRate;
    const delay = Math.round(rate / frequency);
    const buffer = audio.createBuffer(1, rate * 3, rate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < delay; i++) samples[i] = (Math.random() - 0.5) * 0.34;
    for (let i = delay; i < samples.length; i++) {
      samples[i] = 0.496 * (samples[i - delay] + samples[i - delay + 1]);
    }
    const string = audio.createBufferSource();
    const gain = audio.createGain();
    string.buffer = buffer;
    gain.gain.setValueAtTime(0.75, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 2.9);
    string.connect(gain).connect(audio.destination);
    string.start(start + index * 0.046);
  });
}

export default function Moments() {
  const [step, setStep] = useState(0);
  const [hour, setHour] = useState<Hour>(hours[0]);
  const [sound, setSound] = useState<"idle" | "played" | "error">("idle");
  const audio = useRef<AudioContext | null>(null);
  const story = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const navigating = useRef(false);
  const scene = scenes[step];

  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => {
    if (!navigating.current) return;
    navigating.current = false;
    heading.current?.focus({ preventScroll: true });
    story.current?.closest("section")?.scrollIntoView({ block: "start" });
    story.current?.closest(".pen")?.dispatchEvent(new CustomEvent("pen:redraw"));
  }, [step]);

  function go(next: number) {
    navigating.current = true;
    setStep(next);
    if (next === 0) {
      setSound("idle");
      void audio.current?.close();
      audio.current = null;
    }
  }

  async function play() {
    try {
      const context = audio.current ??= new AudioContext();
      await context.resume();
      if (context !== audio.current) return;
      strum(context);
      setSound("played");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        story.current?.querySelector(".mateo-art")?.animate(
          [{ rotate: "0deg" }, { rotate: "3deg" }, { rotate: "-2deg" }, { rotate: "0deg" }],
          { duration: 650, easing: "ease-out" },
        );
      }
    } catch {
      setSound("error");
    }
  }

  return (
    <div className="mateo" ref={story}>
      <div className="mateo-intro">
        <p className="pen-label">{scene.day} · {scene.time ?? hour}</p>
        <h2 ref={heading} tabIndex={-1} id="momentos-title">
          {scene.title}<br /><em>{scene.emphasis}</em>
        </h2>
        <Guitar />
      </div>
      <div className="mateo-stage" key={step}>
        <div className="mateo-header">
          <strong>{["Escuela Sol · Guitarra", "Agenda de la escuela", "Bandeja de la escuela", "Escuela Sol"][step]}</strong>
          <span className="pen-label">Ejemplo</span>
        </div>
        {step === 0 && <>
          <Message from="Mamá de Mateo" text="¡Hola! ¿Mi hijo puede probar una clase de guitarra este sábado?" />
          <Message outgoing from="Agente de allok" text="¡Claro! Tengo lugar a las 10:00 y a las 16:00. ¿Qué hora les viene mejor?" />
          <p className="mateo-hint">Elige una hora para Mateo.</p>
          <div className="mateo-choices">
            {hours.map(time => (
              <button type="button" key={time} onClick={() => { setHour(time); go(1); }}>A las {time}</button>
            ))}
          </div>
        </>}
        {step === 1 && <>
          <Calendar hour={hour} />
          <p className="mateo-hint">El agente confirmó la hora. Queda una pregunta.</p>
          <button type="button" className="pen-btn" onClick={() => go(2)}>Ver qué preguntó su mamá →</button>
        </>}
        {step === 2 && <>
          <Message from="Mamá de Mateo" text="¿Le pueden prestar una guitarra? Todavía no tenemos una en casa." />
          <Message outgoing from="Agente de allok" text="Le pregunto al profe y te confirmamos por aquí." />
          <p className="mateo-hint">El profe revisa el salón. Queda una guitarra libre.</p>
          <button type="button" className="pen-btn" onClick={() => go(3)}>Leer la respuesta del profe →</button>
        </>}
        {step === 3 && <>
          <Message outgoing from="Profe · Viernes, 08:06" text={`¡Sí! Le guardo una guitarra a Mateo. Nos vemos el sábado a las ${hour}.`} />
          <p className="mateo-chord">El primer acorde de Mateo.</p>
          <button type="button" className="pen-btn" onClick={play}>
            <Volume2 size={18} aria-hidden />{sound === "played" ? "Volver a escuchar" : "Escuchar el acorde"}
          </button>
          {sound === "error" && <p role="status">No se pudo reproducir el audio. Vuelve a intentarlo.</p>}
          <div><a className="pen-link" href={SITE_REGISTER}>Probar allok en mi negocio</a></div>
        </>}
      </div>
      <div className="mateo-controls">
        <span className="mateo-dots" aria-label={`Paso ${step + 1} de 4`} role="img">
          {scenes.map((item, i) => <i key={item.title} data-active={step === i} />)}
        </span>
        {step > 0 && <button type="button" onClick={() => go(0)}><RotateCcw size={15} aria-hidden />Volver al inicio</button>}
      </div>
    </div>
  );
}
