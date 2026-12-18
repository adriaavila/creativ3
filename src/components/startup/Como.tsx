import { MarkSvg, Rise } from "@/components/ak/Brand";
import Escribeme from "@/components/vitrina/Escribeme";

// Cómo se trabaja, con el ok del dueño donde le toca darlo, como en /work#empezar.
const PASOS: { n: string; titulo: string; texto: string; ok?: string }[] = [
  {
    n: "01",
    titulo: "I map your operation.",
    texto: "One week inside how you sell, book and collect. You get the agents ranked by money or hours, and one working on your own data.",
    ok: "Your ok: on the plan and the price",
  },
  {
    n: "02",
    titulo: "I deploy it.",
    texto: "The agent goes live in your real operation, with tests that keep it honest. Nothing reaches a customer before you try it.",
    ok: "Your ok: before it answers anyone",
  },
  {
    n: "03",
    titulo: "I run it, and report in money.",
    texto: "Every month: what it answered, booked or brought back, and what I changed. You can stop whenever you want.",
    ok: "Your ok: on every change",
  },
];

// Los precios esperan el visto bueno de Adrián. Con true vuelven los montos del plan del 16 de diciembre.
const MOSTRAR_PRECIOS = false;

/** Cómo se empieza, en Cloud: tres pasos, el precio y la salida por WhatsApp. */
export default function Como() {
  return (
    <section id="como" aria-labelledby="como-titulo" className="section section-stack" data-theme="cloud" data-stagger>
      <div className="section-title">
        <p className="label" data-reveal="fade">
          How it works
        </p>
        <h2 id="como-titulo" className="headline" data-reveal="rise">
          <Rise>Inside your business,</Rise>
          <Rise line={1}>not on a slide.</Rise>
        </h2>
      </div>
      <div>
        <ol className="principles" data-reading data-stagger>
          {PASOS.map((p) => (
            <li key={p.n} data-reveal="row">
              <b>
                {p.n} {p.titulo}
              </b>
              <span>
                {p.texto}
                {p.ok ? (
                  <span className="ok" data-reveal="close">
                    <MarkSvg />
                    {p.ok}
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
        <div className="empezar-pie">
          {MOSTRAR_PRECIOS ? (
            <p className="lead" data-reveal>
              A deploy is US$990, then you pay for what the agent does, from US$199 a month. For AI startups, a two-week deployment
              starts at US$2,500.
            </p>
          ) : (
            <p className="lead" data-reveal>
              Fixed price before we start.
            </p>
          )}
          <Escribeme data-reveal />
        </div>
      </div>
    </section>
  );
}
