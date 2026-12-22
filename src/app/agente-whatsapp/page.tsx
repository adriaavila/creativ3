import type { Metadata } from "next";
import PenDemo from "@/components/pen/PenDemo";
import { FEATURE_FRAMES } from "@/components/pen/site/Frames";
import Moments from "@/components/pen/site/Moments";
import ClosingQuestion from "@/components/pen/site/ClosingQuestion";
import HeroHands from "@/components/pen/site/HeroHands";
import Hub, { HubTitle } from "@/components/pen/site/Hub";
import SiteShell from "@/components/pen/site/SiteShell";
import KommoReceipt from "@/components/pen/variants/KommoReceipt";
import {
  FACTURA,
  FAQ_HEAD,
  FEATURES,
  FEATURES_HEAD,
  FOOT,
  HUB,
  PRICE,
  SITE_CAMPAIGN,
  SITE_FAQS,
  SITE_AGENT_CONTACT,
  SITE_REGISTER,
  TRUST,
  TRUST_HEAD,
} from "@/lib/pen-site";
import { KOMMO } from "@/lib/pen-variants";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";

// El sitio de producto del agente de WhatsApp. Fue la portada del 9 al 20 de diciembre de 2026;
// desde entonces la portada es la agencia (Adrián: «la web enfocada en la agencia y los productos
// en otras páginas como ofertas individuales») y este sitio vive aquí entero.
// Historia original: la portada era el sitio de producto de allok (9 de diciembre de 2026). Adrián
// eligió «La factura» y pidió un sitio completo y AI-native con sentry.io/welcome
// de inspiración y las manos de vuelta en la portada; vio el prototipo y dijo
// «me gusta, constrúyelo». Su trabajo freelance se va a otra web; su cuaderno
// sigue en /adrian.

const TITLE = "allok · Un agente de IA para tu WhatsApp";
const DESCRIPTION =
  "Un agente de IA contesta tu WhatsApp, agenda y anota cada venta. US$99 al mes, hasta 3 personas de tu equipo. Pruébalo 7 días gratis, sin tarjeta.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/agente-whatsapp" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/agente-whatsapp", siteName: "allok", type: "website", locale: "es" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function AgenteWhatsApp() {
  return (
    <SiteShell home>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(SITE_FAQS.map((f) => ({ q: f.q, a: f.a })))) }} />
      <HeroHands />
      <section className="pen-section site-moments-section" id="momentos" data-pen-column aria-labelledby="momentos-title">
        <Moments />
      </section>

      {/* «Arma tu demo»: el dueño ve a SU agente antes de crear cuenta. Entrada principal de venta. */}
      <section className="pen-section" id="tu-demo" aria-labelledby="tu-demo-title">
        <header className="pen-head">
          <h2 id="tu-demo-title" className="pen-h2">
            Mira cómo le contestaría <em>a tus clientes.</em>
          </h2>
          <p className="pen-sub">
            Pega tu web: tu agente la lee y le escribes como si fueras un cliente. Si te gusta, al crear tu cuenta ya viene con lo que aprendió.
          </p>
        </header>
        <PenDemo campaign={SITE_CAMPAIGN} registerHref={SITE_REGISTER} />
      </section>

      <section className="pen-section" id="producto" aria-labelledby="producto-title">
        <header className="pen-head">
          <h2 id="producto-title" className="pen-h2">
            {FEATURES_HEAD.title}{" "}
            <em>
              {FEATURES_HEAD.titleEm}
            </em>
          </h2>
          <p className="pen-sub">{FEATURES_HEAD.sub}</p>
        </header>
        {FEATURES.map((f, i) => {
          const Frame = FEATURE_FRAMES[f.id as keyof typeof FEATURE_FRAMES];
          return (
            <article key={f.id} id={f.id} className={i % 2 ? "site-feature is-flip" : "site-feature"} aria-labelledby={`${f.id}-title`}>
              <div className="site-feature-text">
                <p className="pen-label">{f.label}</p>
                <h3 id={`${f.id}-title`} className="site-feature-title">
                  {f.title}
                </h3>
                <p className="pen-body">{f.body}</p>
                <a className="pen-link" href={f.link.href}>
                  {f.link.label}
                </a>
              </div>
              <div className="site-feature-frame" data-pen="wrap">
                <Frame />
              </div>
            </article>
          );
        })}
      </section>

      <section className="pen-section" id="conecta" aria-labelledby="conecta-title">
        <header className="pen-head">
          <h2 id="conecta-title" className="pen-h2">
            <HubTitle />
          </h2>
          <p className="pen-sub">{HUB.sub}</p>
        </header>
        <Hub />
      </section>

      <section className="pen-section" id="confianza" aria-labelledby="confianza-title">
        <header className="pen-head">
          <h2 id="confianza-title" className="pen-h2">
            {TRUST_HEAD.title}{" "}
            <em>
              {TRUST_HEAD.titleEm}
            </em>
          </h2>
        </header>
        <ul className="site-trust">
          {TRUST.map((t) => (
            <li key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pen-section" id="precio" aria-labelledby="precio-title">
        <header className="pen-head">
          <h2 id="precio-title" className="pen-h2">
            {PRICE.title}{" "}
            <em>
              {PRICE.titleEm}
            </em>
          </h2>
          <p className="pen-sub">{PRICE.sub}</p>
        </header>
        <div className="site-price">
          <article className="site-price-main" aria-labelledby="precio-agente">
            <h3 id="precio-agente" className="site-price-name">
              El agente de allok
            </h3>
            <p className="site-price-amount">
              <span>US${PRICE.amount}</span>
              <small>al mes, hasta 3 personas</small>
            </p>
            <ul className="site-price-list">
              {PRICE.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="site-price-ctas">
              <a className="pen-btn is-big" href={SITE_REGISTER}>
                Empieza gratis, sin tarjeta
              </a>
              <p className="pen-fine">7 días gratis. Mes a mes. 30 días de garantía.</p>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
              <a className="pen-link" href="/precio#cuenta">
                Haz la cuenta con tu negocio
              </a>
            </div>
          </article>
          <article className="site-price-custom" aria-labelledby="precio-medida">
            <h3 id="precio-medida" className="site-price-name">
              A medida
            </h3>
            <p className="site-price-amount is-words">Se conversa</p>
            <ul className="site-price-list">
              {PRICE.custom.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a className="pen-link" href={SITE_AGENT_CONTACT} target="_blank" rel="noopener noreferrer">
              Habla con un agente
            </a>
          </article>
        </div>
      </section>

      <section className="pen-section site-bill" id="factura" aria-labelledby="factura-title">
        <div className="site-bill-text">
          <p className="pen-label">{FACTURA.label}</p>
          <h2 id="factura-title" className="pen-h2">
            {FACTURA.title}{" "}
            <em>
              {FACTURA.titleEm}
            </em>
          </h2>
          <p className="pen-sub">{FACTURA.sub}</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
          <a className="pen-link" href="/alternativa-a/kommo">
            La comparación completa
          </a>
          <p className="pen-sources is-inline site-bill-sources">
            Planes que Kommo publica en español, consultados el 8 de diciembre de 2026:{" "}
            {KOMMO.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 ? " · " : ""}
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
        <KommoReceipt />
      </section>

      <section className="pen-section" id="preguntas" aria-labelledby="preguntas-title">
        <header className="pen-head">
          <h2 id="preguntas-title" className="pen-h2">
            {FAQ_HEAD.title}{" "}
            <em>
              {FAQ_HEAD.titleEm}
            </em>
          </h2>
        </header>
        <dl className="pen-faq">
          {SITE_FAQS.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="site-end" id="final" aria-labelledby="final-title">
        <h2 id="final-title" className="site-end-word">
          {FOOT.word}
        </h2>
        <ClosingQuestion />
        <div className="site-end-ctas">
          <a className="pen-btn is-big" href={SITE_REGISTER} data-pen="loop">
            {FOOT.cta}
          </a>
          <a className="pen-link" href={SITE_AGENT_CONTACT} target="_blank" rel="noopener noreferrer">
            {FOOT.human}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
