"use client";

import { useRef, useState } from "react";

import { PRICE } from "@/lib/pen-site";

const questions = [
  { label: "¿Cuánto cuesta?", fact: `El plan cuesta US$${PRICE.amount} al mes para hasta 3 personas del equipo. La configuración está incluida.` },
  { label: "¿Puedo usar mi número?", fact: "Sí. El agente se conecta a tu número de siempre con la API oficial de WhatsApp Business." },
  { label: "¿Cómo lo pruebo?", fact: "Crea tu cuenta desde «Empieza gratis». Tienes 7 días sin tarjeta para probar el agente con tu negocio." },
];

export default function ClosingQuestion() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const slug = useRef("");
  const pending = useRef(false);

  async function ask({ label: value, fact }: typeof questions[number]) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setQuestion(value);
    setAnswer("");
    try {
      if (!slug.current) {
        const res = await fetch("/api/demo/crear", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ website: "https://allok.fun/", name: "allok" }),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!data.slug) throw new Error();
        slug.current = data.slug;
      }
      const res = await fetch(`/api/demo/${slug.current}/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: value }] }),
      });
      if (!res.ok) throw new Error();
      const { reply, fallback, limited } = await res.json();
      if (fallback || limited) throw new Error();
      if (typeof reply !== "string" || !reply.trim()) throw new Error();
      setAnswer(reply);
    } catch {
      setAnswer(`Según la ficha del producto: ${fact}`);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="site-last-chat">
      <p className="pen-label">Pregúntale al agente de allok</p>
      <div className="site-last-questions">
        {questions.map(q => <button key={q.label} type="button" disabled={busy} aria-pressed={q.label === question} onClick={() => void ask(q)}>{q.label}</button>)}
      </div>
      <div role="status" aria-live="polite" className="site-last-answer">
        {question && <p key={question}><span aria-hidden="true">↳ </span>{busy ? "Escribiendo…" : answer}</p>}
      </div>
    </div>
  );
}
