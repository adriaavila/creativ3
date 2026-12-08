import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import PenDemo from "@/components/pen/PenDemo";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { propsDeImagen } from "@/components/vitrina/imagen";
import { ratioMedido } from "@/lib/historias";
import { countWord } from "@/lib/pen";
import { BUILDS, CUSTOM, FAQS, OFFER, PROOFS, READY, REGISTER_URL, STEPS, TALK_URL, VERSUS, VERSUS_SOURCE, type Proof } from "@/lib/pen-product";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";

// La portada vende lo que Adrián hace: agentes y sistemas de IA a la medida de un negocio
// (8 de diciembre de 2026: «implementaciones a medida de agentes y sistemas para tu negocio…
// algo más deep», después de pedir el 6 una web de producto, en español y «que venda»).
// Usa el sistema de «I never lift the pen»: una sola línea tacha lo que el dueño repite,
// dibuja el sistema, subraya lo que cambió y cierra en el botón. La prueba son sistemas que
// ya trabajan; el agente de WhatsApp se prueba aquí mismo. Su cuaderno vive en /adrian.

const TITLE = "allok · Agentes y sistemas de IA a la medida de tu negocio";
const DESCRIPTION =
  "Diseño e implemento agentes de IA y sistemas hechos para tu negocio: atienden a tus clientes, ordenan tu operación y te dicen qué pasó. Empieza con un diagnóstico gratis.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: "allok", type: "website", locale: "es" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const NUMBER_WORDS: Record<string, string> = { One: "Un", Two: "Dos", Three: "Tres", Four: "Cuatro", Five: "Cinco", Six: "Seis" };

function Shot({ proof }: { proof: Proof }) {
  const { image } = proof;
  if (!image) return null;
  const ratio = image.phone ? (ratioMedido(image.src) ?? 9 / 19) : 16 / 10;
  const img = propsDeImagen({
    src: image.src,
    alt: image.alt,
    fill: true,
    sizes: image.phone ? "(max-width: 760px) 70vw, 300px" : "(max-width: 760px) 92vw, 56vw",
    loading: "lazy",
  });
  return (
    <figure className={image.phone ? "pen-frame is-phone" : "pen-frame"}>
      <div className="pen-shot" data-pen="wrap" style={{ aspectRatio: String(+ratio.toFixed(4)) } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element -- es el <img> de next/image, sin su JS */}
        <img {...img} alt={image.alt} />
      </div>
    </figure>
  );
}

export default function Home() {
  const count = countWord(PROOFS.length);
  return (
    <div className={`pen ${penFonts}`} lang="es">
      <PenLine />
      <noscript>
        <style>{`.pen [data-pen] img{filter:none!important;opacity:1!important}`}</style>
      </noscript>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(FAQS.map((f) => ({ q: f.q, a: f.a })))) }} />

      <header className="pen-top is-product">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
        <a className="pen-wordmark" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </a>
        <a className="pen-btn is-small" href={TALK_URL} target="_blank" rel="noopener noreferrer">
          Hablemos
        </a>
      </header>

      <main>
        <section className="pen-hero is-product" data-pen-pad aria-labelledby="pen-title">
          <p className="pen-label">Agentes y sistemas de IA a medida</p>
          <h1 id="pen-title" className="pen-display" data-pen="start">
            Lo que se repite no debería pasar por <em>ti.</em>
          </h1>
          <p className="pen-lead">
            Diseño e implemento agentes de IA y sistemas hechos para tu negocio. Atienden a tus clientes, ordenan tu
            operación y te dicen qué pasó. Los construyo con tu forma de trabajar y quedan funcionando.
          </p>
          <ul className="pen-offer-line">
            {OFFER.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="pen-cta-row">
            <a className="pen-btn is-big" href={TALK_URL} target="_blank" rel="noopener noreferrer">
              Cuéntame qué se repite
            </a>
            <a className="pen-link" href="#tuyo">
              Ver uno funcionando
            </a>
          </div>
          <p className="pen-hint pen-label" aria-hidden="true">
            Dibuja algo. La pluma es tuya hasta que bajes.
          </p>
        </section>

        <section className="pen-section" id="prueba" data-pen-column aria-labelledby="pen-proof-title">
          <header className="pen-head">
            <p className="pen-label">Sistemas que ya trabajan</p>
            <h2 id="pen-proof-title" className="pen-h2">
              {NUMBER_WORDS[count] ?? count} cosas que ya nadie hace a <em>mano.</em>
            </h2>
            <p className="pen-sub">
              Cada sistema empezó con una frase que su dueño estaba cansado de decir. La línea te muestra qué quedó en su
              lugar.
            </p>
          </header>

          {PROOFS.map((proof, i) => (
            <article className={proof.image ? "pen-story" : "pen-story is-agent"} key={proof.id}>
              <p className="pen-label">{proof.label}</p>
              <p className="pen-before">
                <span data-pen="strike">{proof.before}</span>
              </p>
              {proof.image ? (
                <div className={i % 2 === 1 ? "pen-row is-flip" : "pen-row"}>
                  <div className="pen-after">
                    <span className="pen-glyph" data-pen="draw" data-glyph={proof.glyph} />
                    <h3 className="pen-result">
                      <span data-pen="underline">{proof.after}</span>
                    </h3>
                    <p className="pen-body">{proof.body}</p>
                    {proof.link ? (
                      <a className="pen-link" href={proof.link.href} target="_blank" rel="noopener noreferrer">
                        {proof.link.text}
                      </a>
                    ) : null}
                  </div>
                  <Shot proof={proof} />
                </div>
              ) : (
                <div className="pen-row is-agent">
                  <span className="pen-glyph is-big" data-pen="draw" data-glyph={proof.glyph} />
                  <div className="pen-after">
                    <h3 className="pen-result">
                      <span data-pen="underline">{proof.after}</span>
                    </h3>
                    <p className="pen-body">{proof.body}</p>
                    <a className="pen-link" href="#tuyo">
                      Pruébalo con tu web
                    </a>
                  </div>
                </div>
              )}
            </article>
          ))}
        </section>

        <section className="pen-section pen-turn" id="tuyo" aria-labelledby="pen-turn-title">
          <header className="pen-head">
            <p className="pen-label">Tu turno</p>
            <h2 id="pen-turn-title" className="pen-h2">
              Pega tu web. Mira uno <em>funcionando.</em>
            </h2>
            <p className="pen-sub">
              El agente de WhatsApp es el sistema que ya está hecho. Lee la web de tu negocio y arma uno que ya conoce tus
              servicios y horarios. Escríbele aquí mismo, como si fueras un cliente.
            </p>
          </header>
          <PenDemo />
        </section>

        <section className="pen-section" id="que" aria-labelledby="pen-builds-title">
          <header className="pen-head">
            <p className="pen-label">Lo que construyo</p>
            <h2 id="pen-builds-title" className="pen-h2">
              No entrego software. Te quito trabajo de <em>encima.</em>
            </h2>
          </header>
          <dl className="pen-builds">
            {BUILDS.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.body}</dd>
              </div>
            ))}
          </dl>
          <ol className="pen-how">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pen-section" id="frente" aria-labelledby="pen-versus-title">
          <header className="pen-head">
            <p className="pen-label">Frente a un CRM como Kommo</p>
            <h2 id="pen-versus-title" className="pen-h2">
              Te venden una herramienta. Yo te dejo el trabajo <span data-pen="underline"><em>hecho.</em></span>
            </h2>
          </header>
          <dl className="pen-versus">
            {VERSUS.map((v) => (
              <div key={v.topic}>
                <dt className="pen-label">{v.topic}</dt>
                <dd className="pen-versus-tool">
                  <span className="pen-sr">Un CRM por usuario: </span>
                  <span data-pen="strike">{v.tool}</span>
                </dd>
                <dd className="pen-versus-allok">
                  <span className="pen-sr">allok: </span>
                  {v.allok}
                </dd>
              </div>
            ))}
          </dl>
          <p className="pen-versus-source">
            <a href={VERSUS_SOURCE.href} target="_blank" rel="noopener noreferrer">
              {VERSUS_SOURCE.label}
            </a>
            .
          </p>
        </section>

        <section className="pen-section" id="empezar" aria-labelledby="pen-ways-title">
          <header className="pen-head">
            <p className="pen-label">Cómo se empieza</p>
            <h2 id="pen-ways-title" className="pen-h2">
              Dos formas de <em>empezar.</em>
            </h2>
          </header>
          <div className="pen-ways">
            <div className="pen-way">
              <h3>El agente de WhatsApp, listo</h3>
              <p className="pen-way-price">
                US$99 <small>al mes</small>
              </p>
              <ul className="pen-included">
                {READY.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="pen-outs">
                <a className="pen-btn" href={REGISTER_URL}>
                  Probar 7 días gratis
                </a>
              </div>
            </div>
            <div className="pen-way">
              <h3>Un sistema a tu medida</h3>
              <p className="pen-way-price is-words">Se conversa</p>
              <ul className="pen-included">
                {CUSTOM.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="pen-outs">
                <a className="pen-btn" href={TALK_URL} target="_blank" rel="noopener noreferrer">
                  Pedir mi diagnóstico
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="pen-section" aria-labelledby="pen-early-title">
          <header className="pen-head">
            <p className="pen-label">Dicho de frente</p>
            <h2 id="pen-early-title" className="pen-h2">
              Trabajas <em>conmigo.</em>
            </h2>
          </header>
          <p className="pen-early">
            allok soy yo. Diseño, construyo y cuido cada sistema, con agentes que hacen la mitad aburrida del trabajo. Aquí
            no hay un muro de logos: hay sistemas funcionando que puedes abrir, y mi número directo.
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
          <p className="pen-label">Empieza por una frase</p>
          <h2 id="pen-end-title" className="pen-h2 is-big">
            ¿Qué se repite en tu <em>negocio?</em>
          </h2>
          <a className="pen-btn is-big" data-pen="loop" href={TALK_URL} target="_blank" rel="noopener noreferrer">
            Cuéntamelo por WhatsApp
          </a>
          <a className="pen-link" href={REGISTER_URL}>
            O prueba el agente 7 días gratis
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
