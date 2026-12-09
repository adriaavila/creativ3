import type { Metadata } from "next";
import PenDemo from "@/components/pen/PenDemo";
import PenLine from "@/components/pen/PenLine";
import { penFonts } from "@/components/pen/fonts";
import { FEATURE_FRAMES } from "@/components/pen/site/Frames";
import HeroHands from "@/components/pen/site/HeroHands";
import Hub, { HubTitle } from "@/components/pen/site/Hub";
import Mk from "@/components/pen/site/Mk";
import Moments from "@/components/pen/site/Moments";
import SiteNav from "@/components/pen/site/SiteNav";
import KommoReceipt from "@/components/pen/variants/KommoReceipt";
import {
  FACTURA,
  FAQ_HEAD,
  FEATURES,
  FEATURES_HEAD,
  FOOT,
  HUB,
  MOMENTS_HEAD,
  PRICE,
  SANDBOX,
  SITE_CAMPAIGN,
  SITE_FAQS,
  SITE_HUMAN,
  SITE_REGISTER,
  TRUST,
  TRUST_HEAD,
} from "@/lib/pen-site";
import { KOMMO } from "@/lib/pen-variants";
import "@/components/pen/pen.css";
import "@/components/pen/product.css";
import "@/components/pen/variants.css";
import "@/components/pen/site.css";

// El prototipo del sitio de producto (9 de diciembre de 2026). Adrián eligió
// «La factura» y pidió un sitio completo y AI-native con sentry.io/welcome de
// inspiración y las manos de vuelta en la portada. No se indexa, no está en el
// menú y no toca la portada: es para que él lo recorra y diga sí o qué cambia.

export const metadata: Metadata = {
  title: { absolute: "allok · Un agente de IA para tu WhatsApp (prototipo)" },
  description: "Prototipo del sitio de producto de allok: un agente de IA para tu WhatsApp por US$99 al mes para todo tu equipo.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={`pen is-site ${penFonts}`} lang="es" data-mk="on">
      <PenLine />
      <SiteNav />

      <main>
        <HeroHands />

        {/* La franja de Sentry donde presumen clientes; aquí, la factura. */}
        <section className="pen-section site-bill" id="factura" data-pen-column aria-labelledby="factura-title">
          <div className="site-bill-text">
            <p className="pen-label">{FACTURA.label}</p>
            <h2 id="factura-title" className="pen-h2" data-pen="start">
              <Mk m={FACTURA.title} />{" "}
              <em>
                <Mk m={FACTURA.titleEm} />
              </em>
            </h2>
            <p className="pen-sub">{FACTURA.sub}</p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
            <a className="pen-link" href="/prototipos/alternativa-a-kommo">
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

        <section className="pen-section site-moments-section" id="momentos" aria-labelledby="momentos-title">
          <h2 id="momentos-title" className="pen-sr">
            Contesta, agenda y te avisa
          </h2>
          <Moments sub={<Mk m={MOMENTS_HEAD.sub} />} />
        </section>

        <section className="pen-section" id="producto" aria-labelledby="producto-title">
          <header className="pen-head">
            <h2 id="producto-title" className="pen-h2">
              <Mk m={FEATURES_HEAD.title} />{" "}
              <em>
                <Mk m={FEATURES_HEAD.titleEm} />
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

        <section className="pen-section pen-turn" id="prueba" aria-labelledby="prueba-title">
          <header className="pen-head">
            <p className="pen-label">{SANDBOX.label}</p>
            <h2 id="prueba-title" className="pen-h2">
              <Mk m={SANDBOX.title} />{" "}
              <em>
                <Mk m={SANDBOX.titleEm} />
              </em>
            </h2>
            <p className="pen-sub">{SANDBOX.sub}</p>
          </header>
          <PenDemo campaign={SITE_CAMPAIGN} registerHref={SITE_REGISTER} />
          <ol className="site-steps">
            {SANDBOX.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pen-section" id="precio" aria-labelledby="precio-title">
          <header className="pen-head">
            <h2 id="precio-title" className="pen-h2">
              <Mk m={PRICE.title} />{" "}
              <em>
                <Mk m={PRICE.titleEm} />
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
                <small>al mes, todo tu equipo</small>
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
              <a className="pen-link" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
                Habla con un humano
              </a>
            </article>
          </div>
        </section>

        <section className="pen-section" id="confianza" aria-labelledby="confianza-title">
          <header className="pen-head">
            <h2 id="confianza-title" className="pen-h2">
              <Mk m={TRUST_HEAD.title} />{" "}
              <em>
                <Mk m={TRUST_HEAD.titleEm} />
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

        <section className="pen-section" id="preguntas" aria-labelledby="preguntas-title">
          <header className="pen-head">
            <h2 id="preguntas-title" className="pen-h2">
              <Mk m={FAQ_HEAD.title} />{" "}
              <em>
                <Mk m={FAQ_HEAD.titleEm} />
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
          <p className="site-sticker">
            <Mk m={FOOT.pitch} />
          </p>
          <h2 id="final-title" className="site-end-word">
            {FOOT.word}
          </h2>
          <div className="site-end-ctas">
            <a className="pen-btn is-big" href={SITE_REGISTER} data-pen="loop">
              {FOOT.cta}
            </a>
            <a className="pen-link" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
              {FOOT.human}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-foot" id="pie">
        <div className="site-foot-cols">
          {FOOT.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="site-foot-title">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-foot-base">
          <p>{FOOT.by}</p>
          <p className="site-foot-agents">{FOOT.agents}</p>
        </div>
      </footer>
    </div>
  );
}
