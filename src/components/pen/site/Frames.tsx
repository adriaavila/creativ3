import type { ReactNode } from "react";
import {
  FRAME_INBOX,
  FRAME_RESULTS,
  FRAME_TAG,
  FRAME_TONE,
  FRAME_VOICE,
} from "@/lib/pen-site";

/**
 * Los cuadros de producto del sitio, dibujados en código (como los de Sentry,
 * pero sin capturas: la regla es no mostrar pantallas del CRM). Cada uno dice
 * «Ejemplo» arriba y usa negocios inventados. Sin estado: los usan tanto la
 * página como el carrusel de los momentos.
 */
function Frame({ who, note, className, children }: { who: string; note?: string; className?: string; children: ReactNode }) {
  return (
    <figure className={className ? `site-frame ${className}` : "site-frame"}>
      <figcaption className="site-frame-head">
        <span className="site-frame-who">
          {who}
          {note ? <span> · {note}</span> : null}
        </span>
        <span className="site-tag">{FRAME_TAG}</span>
      </figcaption>
      <div className="site-frame-body">{children}</div>
    </figure>
  );
}

/** Una nota de voz que el agente oye, contesta, y lo que no sabe no lo inventa. */
export function FrameVoice() {
  return (
    <Frame who={FRAME_VOICE.business} note={FRAME_VOICE.note} className="is-chat">
      <ol className="site-chat">
        <li className="site-bubble is-voice">
          <span className="site-voice" aria-hidden="true">
            <span className="site-voice-play" />
            <span className="site-voice-wave">
              {Array.from({ length: 28 }, (_, i) => (
                <i key={i} style={{ height: `${28 + Math.round(52 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)))}%` }} />
              ))}
            </span>
            <span className="site-voice-len">{FRAME_VOICE.voice.length}</span>
          </span>
          <span className="site-transcript">
            <span className="site-bubble-who">Lo que oyó</span>«{FRAME_VOICE.voice.transcript}»
          </span>
        </li>
        <li className="site-bubble is-agent">
          <span className="site-bubble-who">Agente</span>
          <span>{FRAME_VOICE.reply}</span>
        </li>
        <li className="site-bubble">
          <span>{FRAME_VOICE.ask}</span>
        </li>
        <li className="site-bubble is-agent">
          <span className="site-bubble-who">Agente</span>
          <span>{FRAME_VOICE.answer}</span>
        </li>
        <li className="site-handoff">{FRAME_VOICE.handoff}</li>
      </ol>
    </Frame>
  );
}

/** Subes tus chats exportados y de ahí salen tus precios, tus respuestas y tu tono. */
export function FrameTone() {
  return (
    <Frame who="Tu negocio" note="Enséñale con tus chats" className="is-tone">
      <p className="site-file">
        <span className="site-file-icon" aria-hidden="true" />
        <span>
          {FRAME_TONE.file}
          <span className="site-file-note">{FRAME_TONE.reading}</span>
        </span>
      </p>
      <dl className="site-learned">
        {FRAME_TONE.learned.map((l) => (
          <div key={l.label}>
            <dt>{l.label}</dt>
            <dd>{l.value}</dd>
          </div>
        ))}
      </dl>
      <p className="site-private">{FRAME_TONE.privacy}</p>
    </Frame>
  );
}

const STATE_CLASS = { agent: "is-agent", you: "is-you", team: "is-team" } as const;

/** Una bandeja para el equipo (hasta 3 personas): quién contesta cada conversación y en qué etapa va. */
export function FrameInbox() {
  return (
    <Frame who="Bandeja" note="Tu número de siempre" className="is-inbox">
      <ul className="site-inbox">
        {FRAME_INBOX.rows.map((r) => (
          <li key={r.name}>
            <span className="site-avatar" aria-hidden="true">
              {r.name.charAt(0)}
            </span>
            <span className="site-inbox-text">
              <span className="site-inbox-name">{r.name}</span>
              <span className="site-inbox-last">{r.text}</span>
            </span>
            <span className={`site-state ${STATE_CLASS[r.state]}`}>{r.label}</span>
          </li>
        ))}
      </ul>
      <ol className="site-stages" aria-label="Etapas de venta">
        {FRAME_INBOX.stages.map((s, i) => (
          <li key={s} className={i === 1 ? "is-here" : undefined}>
            {s}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/** La cuenta que hace Inicio: sin el número que pones tú, no hay plata que contar. */
export function FrameResults() {
  return (
    <Frame who="Inicio" note="Cómo lo cuenta" className="is-results">
      <p className="site-sum-title">{FRAME_RESULTS.title}</p>
      <ol className="site-sum">
        {FRAME_RESULTS.rows.map((r) => (
          <li key={r.label}>
            <span className="site-sum-op" aria-hidden="true">
              {r.op}
            </span>
            <span>{r.label}</span>
          </li>
        ))}
      </ol>
      <p className="site-sum-total">
        <span className="site-sum-op" aria-hidden="true">
          =
        </span>
        <span>{FRAME_RESULTS.total}</span>
      </p>
      <p className="site-sum-note">{FRAME_RESULTS.note}</p>
    </Frame>
  );
}

/** El cuadro de cada fila del recorrido del producto. */
export const FEATURE_FRAMES = {
  agente: FrameVoice,
  tono: FrameTone,
  bandeja: FrameInbox,
  resultados: FrameResults,
} as const;
