import type { Metadata } from "next";
import { WordmarkSvg } from "@/components/ak/Brand";
import PenDemo from "@/components/pen/PenDemo";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { FAQS, HERO_CHAT, INCLUDED, MOMENTS, OFFER, REGISTER_URL, STEPS, TALK_URL } from "@/lib/pen-product";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";

// La portada es el producto desde el 6 de diciembre de 2026 (Adrián: «make allok web a product
// website», «algo que venda», «en español»). Usa el sistema de «I never lift the pen», que es el
// que le gusta: papel blanco y una sola línea que tacha lo que el negocio contesta hoy, dibuja
// lo que cambia y cierra en el botón. Su cuaderno personal vive en /adrian.

const TITLE = "allok · Recepcionista con IA para el WhatsApp de tu clínica";
const DESCRIPTION =
  "allok contesta el WhatsApp de tu clínica en segundos, agenda la cita y te dice cuánto te trajo. US$99 al mes, configuración gratis y garantía de 30 días.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: "allok", type: "website", locale: "es" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <div className={`pen ${penFonts}`} lang="es">
      <PenLine />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(FAQS.map((f) => ({ q: f.q, a: f.a })))) }} />

      <header className="pen-top is-product">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
        <a className="pen-wordmark" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </a>
        <a className="pen-btn is-small" href={REGISTER_URL}>
          Probar gratis
        </a>
      </header>

      <main>
        <section className="pen-hero is-product" data-pen-pad aria-labelledby="pen-title">
          <div>
            <p className="pen-label">Recepcionista con IA para WhatsApp</p>
            <h1 id="pen-title" className="pen-display" data-pen="start">
              Nunca más dejes a un paciente en <em>visto.</em>
            </h1>
            <p className="pen-lead">
              allok contesta el WhatsApp de tu clínica en segundos, agenda la cita y te dice cuánto te trajo. Yo lo dejo
              andando en tu número de siempre.
            </p>
            <ul className="pen-offer-line">
              {OFFER.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pen-cta-row">
              <a className="pen-btn is-big" href={REGISTER_URL}>
                Probar 7 días gratis
              </a>
              <a className="pen-link" href="#tuyo">
                Ver cómo contestaría el mío
              </a>
            </div>
          </div>

          <figure className="pen-frame">
            <div className="pen-chat is-example">
              <p className="pen-chat-head">
                Clínica Aurora <span>11:47 p. m.</span>
              </p>
              <div className="pen-chat-log">
                {HERO_CHAT.map((m) => (
                  <p key={m.text} className={m.from === "patient" ? "pen-bubble is-patient" : "pen-bubble is-agent"}>
                    {m.text}
                  </p>
                ))}
              </div>
            </div>
            <figcaption className="pen-chat-note">Conversación de ejemplo. La clínica es inventada; abajo armas la tuya.</figcaption>
          </figure>
        </section>

        <section className="pen-section" id="como" data-pen-column aria-labelledby="pen-moments-title">
          <header className="pen-head">
            <p className="pen-label">Lo que cambia</p>
            <h2 id="pen-moments-title" className="pen-h2">
              El que contesta primero, <em>agenda.</em>
            </h2>
            <p className="pen-sub">
              Quien escribe a las once de la noche le escribió también a otras dos clínicas. Esto es lo que tu WhatsApp
              deja de decir.
            </p>
          </header>

          {MOMENTS.map((m, i) => (
            <article className="pen-story pen-moment" key={m.after}>
              <p className="pen-before">
                {/* La primera se tacha desde la izquierda: la línea viene de la portada. */}
                <span data-pen="strike" data-pen-from={i === 0 ? "left" : undefined}>
                  {m.before}
                </span>
              </p>
              <div className="pen-row is-agent">
                <span className="pen-glyph is-big" data-pen="draw" data-glyph={m.glyph} />
                <div className="pen-after">
                  <h3 className="pen-result">
                    <span data-pen="underline">{m.after}</span>
                  </h3>
                  <p className="pen-body">{m.body}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="pen-section pen-turn" id="tuyo" aria-labelledby="pen-turn-title">
          <header className="pen-head">
            <p className="pen-label">Tu turno</p>
            <h2 id="pen-turn-title" className="pen-h2">
              Pega tu web. Conoce al <em>tuyo.</em>
            </h2>
            <p className="pen-sub">
              allok lee la web de tu clínica y arma un agente que ya conoce tus servicios y horarios. Escríbele aquí mismo,
              como si fueras un paciente.
            </p>
          </header>
          <PenDemo />
        </section>

        <section className="pen-section" id="precio" aria-labelledby="pen-deal-title">
          <header className="pen-head">
            <p className="pen-label">La oferta</p>
            <h2 id="pen-deal-title" className="pen-h2">
              Un precio. <em>Sin letra chica.</em>
            </h2>
          </header>
          <div className="pen-deal">
            <p className="pen-price">
              US$99
              <small>al mes, por clínica</small>
            </p>
            <div>
              <ul className="pen-included">
                {INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="pen-fine">
                La cuenta de WhatsApp queda a nombre de tu clínica y Meta te cobra los mensajes directo, a su tarifa.
              </p>
              <div className="pen-outs">
                <a className="pen-btn is-big" href={REGISTER_URL}>
                  Probar 7 días gratis
                </a>
                <a className="pen-link" href={TALK_URL} target="_blank" rel="noopener noreferrer">
                  Prefiero hablar con Adrián
                </a>
              </div>
            </div>
          </div>
          <ol className="pen-how">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pen-section" aria-labelledby="pen-early-title">
          <header className="pen-head">
            <p className="pen-label">Dicho de frente</p>
            <h2 id="pen-early-title" className="pen-h2">
              Llegas <em>temprano.</em>
            </h2>
          </header>
          <p className="pen-early">
            allok lo construyo y lo atiendo yo. Aquí no hay un muro de logos porque las primeras clínicas están entrando
            ahora. Lo que ganas por llegar temprano: mi número directo y un producto que cambia cuando me dices qué le
            falta.
          </p>
          <p className="pen-sign">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
            <a href="/adrian">Adrián Ávila</a>
          </p>
        </section>

        <section className="pen-section" id="preguntas" aria-labelledby="pen-faq-title">
          <header className="pen-head">
            <p className="pen-label">Antes de empezar</p>
            <h2 id="pen-faq-title" className="pen-h2">
              Lo que todos <em>preguntan.</em>
            </h2>
          </header>
          <dl className="pen-faq">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pen-end" aria-labelledby="pen-end-title">
          <p className="pen-label">Esta noche también van a escribir</p>
          <h2 id="pen-end-title" className="pen-h2 is-big">
            ¿Quién les <em>contesta?</em>
          </h2>
          <a className="pen-btn is-big" data-pen="loop" href={REGISTER_URL}>
            Probar 7 días gratis
          </a>
          <a className="pen-link" href={TALK_URL} target="_blank" rel="noopener noreferrer">
            O escríbeme por WhatsApp
          </a>
          <p className="pen-meter pen-label">
            Una sola línea, del titular a este botón · <span data-pen-meter>0.0 m</span> de tinta
          </p>
        </section>
      </main>

      <footer className="pen-foot">
        <p>allok · hecho por Adrián Ávila</p>
        <nav aria-label="Más de allok">
          {/* eslint-disable @next/next/no-html-link-for-pages -- <a> simples, sin JS de next/link */}
          <a href="/adrian">El cuaderno de Adrián</a>
          <a href="/work">Trabajo</a>
          <a href="/es/privacidad">Privacidad</a>
          <a href="/es/terminos">Términos</a>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
        </nav>
      </footer>
    </div>
  );
}
