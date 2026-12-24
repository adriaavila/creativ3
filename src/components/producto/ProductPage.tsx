import AllokLogo from "@/components/brand/AllokLogo";
import { WordmarkSvg } from "@/components/ak/Brand";
import { penFonts } from "@/components/pen/fonts";
import HeroManos from "@/components/producto/HeroManos";
import ProductNav from "@/components/producto/ProductNav";
import ProductTabs from "@/components/producto/ProductTabs";
import SocialIcons from "@/components/producto/SocialIcons";
import WhatsAppCorner from "@/components/producto/WhatsAppCorner";
import PreguntaCrm from "@/components/pregunta-crm/PreguntaCrm";
import { whatsappUrl } from "@/lib/contact";
import { soldPlans, type Plan } from "@/lib/plans";
import {
  HBR_SOURCE,
  PLAN_NAMES,
  PRODUCT_COPY,
  PRODUCT_LOCALES,
  PRODUCT_PATH,
  askAiLinks,
  money,
  productJsonLd,
  productPlans,
  type ProductCopy,
  type ProductLocale,
  type TabId,
  type TrustIcon,
} from "@/lib/producto";
import { SITE_URL, faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "./producto.css";

// La página de producto de allok, a la altura de evolutionfoundation.com.br
// (pedido de Adrián, 22 de diciembre de 2026). El texto vive en lib/producto.ts
// y los precios en lib/plans.ts; aquí solo se arma.

const LANG_NAMES: Record<ProductLocale, string> = { es: "Español", en: "English" };

/** El título de la portada, con su palabra en cursiva azul. Es la única: en cada título ya parecía plantilla. */
function Lead({ parts }: { parts: [string, string, string] }) {
  return (
    <>
      {parts[0]}
      <em>{parts[1]}</em>
      {parts[2]}
    </>
  );
}

function trialHref(locale: ProductLocale, appPlan?: string, payNow = false): string {
  // allok.fun/signup lleva al registro de la app (next.config.ts); aquí, la dirección propia.
  const url = new URL(`${SITE_URL}/signup`);
  if (appPlan) url.searchParams.set("plan", appPlan);
  // `pagar=1`: el registro de la app pasa directo al checkout de ese plan.
  if (payNow) url.searchParams.set("pagar", "1");
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "crm");
  url.searchParams.set("utm_campaign", `crm-${locale}`);
  return `${url.pathname}${url.search}`;
}

/**
 * A dónde lleva el botón de cada plan. El que la app ya vende (hoy Completo,
 * `NEXT_PUBLIC_SOLD_PLANS`) abre el registro con su plan: el hilo del CRM
 * comprobó en producción que /register?plan=pro carga y el registro está
 * abierto. Los demás se piden por WhatsApp, y el botón lo dice.
 */
function planCta(plan: Plan, copy: { cta: string }, t: ProductCopy, locale: ProductLocale): { href: string; label: string } {
  if (plan.appPlan && soldPlans().includes(plan.appPlan))
    // Completo abre la prueba sin tarjeta; un plan vendido sin prueba (Esencial, Equipo, cuando
    // NEXT_PUBLIC_SOLD_PLANS los incluya) va directo al pago.
    return plan.trialDays
      ? { href: trialHref(locale, plan.appPlan), label: t.plans.trialCta }
      : { href: trialHref(locale, plan.appPlan, true), label: copy.cta };
  if (!plan.appPlan) return { href: whatsappUrl(t.whatsapp.custom), label: copy.cta };
  return { href: whatsappUrl(t.whatsapp.plan(PLAN_NAMES[locale][plan.key] ?? plan.name)), label: t.plans.askCta };
}

/** Desde /en/crm, las páginas del sitio que solo existen en español. */
function hrefLang(href: string, locale: ProductLocale): string | undefined {
  if (locale !== "en" || !href.startsWith("/") || href.startsWith("/en/") || href.endsWith(".txt")) return undefined;
  return "es";
}

function Check() {
  return (
    <svg className="pd-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.4l2.7 2.6 5.7-6" />
    </svg>
  );
}

type IconName = TrustIcon | "arrow";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, string> = {
    shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6Z M8.5 12l2.5 2.5 4.5-5",
    key: "M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-3h3l1.1-1.1A4 4 0 0 1 15 7Z M16 8h.01",
    undo: "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
    lock: "M6 11h12v9H6Z M8.5 11V8a3.5 3.5 0 0 1 7 0v3 M12 15v2",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  return (
    <svg className="pd-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

/** El sello de la tarjeta de Meta: nuestro, no el logo de Meta. */
function Seal() {
  return (
    <svg className="pd-seal" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1L2.7 15.5l1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3Z" />
      <path className="pd-seal-tick" d="M8.3 12.2l2.5 2.4 4.9-5.2" />
    </svg>
  );
}

function LangSwitch({ locale, label }: { locale: ProductLocale; label: string }) {
  return (
    <details className="pd-lang">
      <summary aria-label={`${label}: ${LANG_NAMES[locale]}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        </svg>
        <span>{locale.toUpperCase()}</span>
        <svg className="pd-caret" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ul>
        {PRODUCT_LOCALES.map((l) => (
          <li key={l}>
            <a href={PRODUCT_PATH[l]} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined}>
              <span className="pd-lang-code">{l.toUpperCase()}</span>
              {LANG_NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function HeroChat({ t }: { t: ProductCopy }) {
  const c = t.hero.chat;
  return (
    <div className="pd-hero-art" aria-hidden="true">
      <div className="pd-phone">
        <div className="pd-phone-top">
          <span className="pd-avatar">
            <AllokLogo variant="mark" state="activo" size={30} />
          </span>
          <span>
            <strong>{c.business}</strong>
            <small>{c.status}</small>
          </span>
        </div>
        <div className="pd-phone-body">
          <p className="pd-bubble is-in">{c.inbound}</p>
          <p className="pd-bubble is-out">{c.reply}</p>
          <p className="pd-bubble is-in">{c.slot}</p>
          <p className="pd-bubble is-out">{c.confirm}</p>
          <p className="pd-booked">
            <span />
            {c.booked}
          </p>
        </div>
      </div>
    </div>
  );
}

function MockFrame({ t, title, children }: { t: ProductCopy; title: string; children: React.ReactNode }) {
  return (
    <div className="pd-app" aria-hidden="true">
      <div className="pd-app-bar">
        <span className="pd-app-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pd-app-title">
          <AllokLogo state="activo" size={14} /> · {title}
        </span>
        <span className="pd-app-example">{t.inside.example}</span>
      </div>
      <div className="pd-app-body">{children}</div>
    </div>
  );
}

function MockInbox({ t }: { t: ProductCopy }) {
  const m = t.inside.mock;
  return (
    <MockFrame t={t} title={m.inbox}>
      <div className="pd-inbox">
        <div className="pd-inbox-list">
          <p className="pd-search">{m.search}</p>
          {m.chats.map((c, i) => (
            <div key={c.name} className={i === 0 ? "pd-row is-active" : "pd-row"}>
              <span className="pd-initial">{c.name[0]}</span>
              <span className="pd-row-text">
                <strong>{c.name}</strong>
                <small>{c.text}</small>
              </span>
              <span className="pd-row-meta">
                <small>{c.time}</small>
                {c.tag ? <em className={i === 2 ? "pd-tag is-warn" : "pd-tag"}>{c.tag}</em> : null}
              </span>
            </div>
          ))}
        </div>
        <div className="pd-inbox-thread">
          {m.thread.map((b, i) => (
            <p key={i} className={b.from === "client" ? "pd-bubble is-in" : "pd-bubble is-out"}>
              {b.text}
            </p>
          ))}
          <p className="pd-handoff">{m.handoff}</p>
        </div>
      </div>
    </MockFrame>
  );
}

function MockAgent({ t }: { t: ProductCopy }) {
  const m = t.inside.mock;
  return (
    <MockFrame t={t} title={m.business}>
      <div className="pd-form">
        <div className="pd-form-head">
          <strong>{m.business}</strong>
          <span className="pd-magic">✦ {m.fillMe}</span>
        </div>
        {m.fields.map((f) => (
          <div key={f.label} className="pd-field">
            <small>{f.label}</small>
            <p>{f.value}</p>
          </div>
        ))}
        <div className="pd-field is-tone">
          <small>{m.tone}</small>
          <p>{m.toneValue}</p>
        </div>
      </div>
    </MockFrame>
  );
}

function MockAgenda({ t }: { t: ProductCopy }) {
  const m = t.inside.mock;
  return (
    <MockFrame t={t} title={m.week}>
      <div className="pd-cal">
        {m.days.map((d, di) => (
          <div key={d} className="pd-cal-col">
            <small>{d}</small>
            {[0, 1, 2, 3, 4].map((row) => {
              const appt = m.appts.find((a) => a.day === di && a.row === row);
              return (
                <span key={row} className={appt ? (appt.busy ? "pd-slot is-busy" : "pd-slot is-on") : "pd-slot"}>
                  {appt?.label}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="pd-synced">
        <span className="pd-dot" /> {m.synced}
      </p>
    </MockFrame>
  );
}

function MockResults({ t }: { t: ProductCopy }) {
  const m = t.inside.mock;
  const max = Math.max(...m.stages.map((s) => s.count));
  return (
    <MockFrame t={t} title={m.results}>
      <div className="pd-results">
        <div className="pd-brought">
          <small>{m.broughtLabel}</small>
          <strong>{m.brought}</strong>
          <span>{m.broughtNote}</span>
        </div>
        <div className="pd-stages">
          {m.stages.map((s) => (
            <div key={s.label} className="pd-stage">
              <span>{s.label}</span>
              <i style={{ width: `${Math.round((s.count / max) * 100)}%` }} />
              <b>{s.count}</b>
            </div>
          ))}
        </div>
        <p className="pd-summary">{m.summary}</p>
      </div>
    </MockFrame>
  );
}

const MOCKS: Record<TabId, (p: { t: ProductCopy }) => React.ReactElement> = {
  bandeja: MockInbox,
  agente: MockAgent,
  agenda: MockAgenda,
  resultados: MockResults,
};

export default function ProductPage({ locale }: { locale: ProductLocale }) {
  const t = PRODUCT_COPY[locale];
  const plans = productPlans();
  const agent = whatsappUrl(t.whatsapp.agent);
  const trial = trialHref(locale);
  const login = "/login";
  const jsonLd = [...productJsonLd(locale), faqJsonLd(t.faq.items.map((f) => ({ q: f.q, a: f.a })))];

  return (
    <div className={`pd ${penFonts}`} lang={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <a className="pd-skip" href="#pd-main">
        {t.nav.skip}
      </a>

      <ProductNav
        menus={t.nav.menus}
        labels={t.nav}
        home="/"
        login={login}
        agent={agent}
        start={trial}
        locale={locale}
        lang={<LangSwitch locale={locale} label={t.nav.language} />}
        social={<SocialIcons label={t.social.label} />}
      />

      <main id="pd-main">
        {/* Portada, con las manos de fondo */}
        <section className="pd-hero" id="pd-hero" aria-labelledby="pd-title">
          <HeroManos pista="pd-hero" />
          <div className="pd-wrap pd-hero-grid">
            <div className="pd-hero-text">
              <h1 id="pd-title" className="pd-h1">
                <Lead parts={t.hero.title} />
              </h1>
              <p className="pd-lede">
                {t.hero.sub}
                <strong>{t.hero.subStrong}</strong>
              </p>
              <div className="pd-cta-row">
                <a className="pd-btn" href={trial}>
                  {t.hero.secondary}
                </a>
                <a className="pd-btn is-ghost" href="#planes">
                  {t.hero.primary}
                </a>
              </div>
              <p className="pd-fine">
                <strong>{t.hero.from(money(Math.min(...plans.filter((p) => p.period).map((p) => p.price)), locale))}</strong> {t.hero.note}
              </p>
            </div>
            <HeroChat t={t} />
          </div>
        </section>

        {/* Por qué confiar */}
        <section className="pd-section pd-trust" id="confianza" aria-labelledby="pd-trust-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <h2 id="pd-trust-title" className="pd-h2">
                {t.trust.title}
              </h2>
              <p className="pd-sub">{t.trust.sub}</p>
            </header>
            <div className="pd-trust-grid">
              <article className="pd-meta" aria-labelledby="pd-meta-title">
                <div className="pd-meta-top">
                  <Seal />
                  <p className="pd-meta-kicker">{t.trust.meta.kicker}</p>
                </div>
                <h3 id="pd-meta-title">{t.trust.meta.title}</h3>
                <dl className="pd-meta-rows">
                  {t.trust.meta.rows.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>
                        <Check />
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="pd-meta-note">{t.trust.meta.note}</p>
              </article>
              <ul className="pd-trust-items">
                {t.trust.items.map((item) => (
                  <li key={item.title} className="pd-trust-item">
                    <span className="pd-trust-icon">
                      <Icon name={item.icon} />
                    </span>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Lo que está pasando y lo que pasa cuando contestas tú solo */}
        <section className="pd-section is-wash" id="lo-que-pasa" aria-labelledby="pd-now-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <h2 id="pd-now-title" className="pd-h2">
                {t.now.title}
              </h2>
              <p className="pd-sub">{t.now.sub}</p>
            </header>
            <div className="pd-stats">
              {t.now.stats.map((s) => (
                <article key={s.value} className="pd-card pd-stat">
                  <strong>{s.value}</strong>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
            <p className="pd-source">
              {t.now.sourceLabel}:{" "}
              <a href={HBR_SOURCE.href} rel="noopener" target="_blank">
                {HBR_SOURCE.label}
              </a>
              .
            </p>
            <h3 className="pd-pains-title">{t.pain.title}</h3>
            <div className="pd-pains">
              {t.pain.cards.map((c) => (
                <article key={c.title} className="pd-pain">
                  <h4>{c.title}</h4>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="pd-section" id="como-funciona" aria-labelledby="pd-how-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <h2 id="pd-how-title" className="pd-h2">
                {t.how.title}
              </h2>
              <p className="pd-sub">{t.how.sub}</p>
            </header>
            <ol className="pd-steps">
              {t.how.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="pd-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="pd-note">
              <span>
                {t.how.note.text}
                <a href={agent} target="_blank" rel="noopener noreferrer">
                  {t.how.note.link}
                </a>
              </span>
            </p>
          </div>
        </section>

        {/* Qué trae */}
        <section className="pd-section is-wash" id="que-trae" aria-labelledby="pd-inside-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <h2 id="pd-inside-title" className="pd-h2">
                {t.inside.title}
              </h2>
              <p className="pd-sub">{t.inside.sub}</p>
            </header>
            <ProductTabs
              tabs={t.inside.tabs.map((tab) => {
                const Mock = MOCKS[tab.id];
                return {
                  id: tab.id,
                  label: tab.label,
                  panel: (
                    <div className="pd-panel">
                      <h3 className="pd-panel-title">{tab.title}</h3>
                      <ul className="pd-panel-checks">
                        {tab.checks.map((c) => (
                          <li key={c}>
                            <Check />
                            {c}
                          </li>
                        ))}
                      </ul>
                      <p className="pd-panel-note">{tab.note}</p>
                      <Mock t={t} />
                    </div>
                  ),
                };
              })}
            />
          </div>
        </section>

        {/* Pregúntale a tu CRM */}
        <section className="pd-section" id="pregunta" aria-labelledby="pd-ask-title">
          <div className="pd-wrap">
            <PreguntaCrm locale={locale} title={t.ask.title} headingId="pd-ask-title" />
          </div>
        </section>

        {/* 07 Planes */}
        <section className="pd-section is-wash" id="planes" aria-labelledby="pd-plans-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <h2 id="pd-plans-title" className="pd-h2">
                {t.plans.title}
              </h2>
              <p className="pd-sub">{t.plans.sub}</p>
            </header>

            <div className="pd-without">
              <div className="pd-without-text">
                <h3>{t.plans.without.title}</h3>
                <p>{t.plans.without.body}</p>
              </div>
              {t.plans.without.rows.map((r) => (
                <div key={r.how} className="pd-without-cell">
                  <small>{r.how}</small>
                  <strong>{r.cost}</strong>
                </div>
              ))}
              <p className="pd-without-foot">{t.plans.without.foot}</p>
            </div>

            <div className="pd-plans">
              {plans.map((plan) => {
                const copy = t.plans.copy[plan.key];
                if (!copy) return null;
                const name = PLAN_NAMES[locale][plan.key] ?? plan.name;
                const cta = planCta(plan, copy, t, locale);
                return (
                  <article key={plan.key} className={plan.featured ? "pd-plan is-featured" : "pd-plan"} aria-labelledby={`pd-plan-${plan.key}`}>
                    {plan.featured ? <p className="pd-plan-flag">{t.plans.featured}</p> : null}
                    <div className="pd-plan-top">
                      <h3 id={`pd-plan-${plan.key}`}>{name}</h3>
                      <p className="pd-plan-kicker">{copy.kicker}</p>
                      <p className="pd-price">
                        {plan.from ? <small>{t.plans.from} </small> : null}
                        <strong>{money(plan.price, locale)}</strong>
                        {plan.period ? <small>{t.plans.perMonth}</small> : null}
                      </p>
                      <p className={plan.period ? "pd-plan-yearly" : "pd-plan-yearly is-muted"}>
                        {plan.yearlyPrice ? t.plans.yearly(money(plan.yearlyPrice, locale)) : plan.period ? " " : t.plans.perProject}
                      </p>
                      <a className={plan.featured ? "pd-btn is-block" : "pd-btn is-block is-ghost"} href={cta.href}>
                        {cta.label}
                      </a>
                      <p className="pd-plan-fine">{plan.trialDays ? t.plans.trial : plan.period ? t.plans.cancel : " "}</p>
                    </div>
                    <div className="pd-plan-body">
                      <p className="pd-plan-line">{copy.line}</p>
                      <ul>
                        {copy.features.map((f) => (
                          <li key={f}>
                            <Check />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="pd-plans-foot">{t.plans.foot}</p>
          </div>
        </section>

        {/* Preguntas */}
        <section className="pd-section" id="preguntas" aria-labelledby="pd-faq-title">
          <div className="pd-wrap pd-faq-grid">
            <header className="pd-head is-left">
              <h2 id="pd-faq-title" className="pd-h2">
                {t.faq.title}
              </h2>
            </header>
            <div className="pd-faq">
              {t.faq.items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="pd-close" aria-labelledby="pd-close-title" data-oscuro>
          <div className="pd-wrap">
            <h2 id="pd-close-title" className="pd-h2">
              {t.close.title}
            </h2>
            <p className="pd-sub">{t.close.sub}</p>
            <div className="pd-cta-row is-center">
              <a className="pd-btn is-light" href={trial}>
                {t.close.secondary}
              </a>
              <a className="pd-btn is-outline-light" href="#planes">
                {t.close.primary}
              </a>
            </div>
            <p className="pd-fine">{t.close.note}</p>
          </div>
        </section>
      </main>

      <footer className="pd-foot" data-oscuro>
        <div className="pd-wrap">
          <div className="pd-foot-grid">
            <div className="pd-foot-brand">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
              <a href="/" aria-label="allok" className="pd-foot-mark">
                <WordmarkSvg />
              </a>
              <p>{t.foot.tagline}</p>
              <div className="pd-foot-cta">
                <a className="pd-btn is-light is-small" href={trial}>
                  {t.nav.start}
                </a>
                <a className="pd-foot-wa" href={agent} target="_blank" rel="noopener noreferrer">
                  {t.nav.human}
                </a>
              </div>
              <SocialIcons label={t.social.label} />
              <p className="pd-foot-ai" id="tu-ia">
                {t.ai.short}{" "}
                {askAiLinks(t.ai.prompt).map((l, i) => (
                  <span key={l.name}>
                    {i > 0 ? " · " : null}
                    <a href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.name}
                    </a>
                  </span>
                ))}
              </p>
            </div>
            {t.foot.columns.map((col) => (
              <nav key={col.title} className="pd-foot-col" aria-label={col.title}>
                <p>{col.title}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <a href={l.href} hrefLang={hrefLang(l.href, locale)}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="pd-foot-base">
            <p>
              © {new Date().getFullYear()} allok · {t.foot.rights}
            </p>
            <ul>
              {t.foot.legal.map((l) => (
                <li key={l.href}>
                  <a href={l.href} hrefLang={hrefLang(l.href, locale)}>
                    {l.label}
                  </a>
                </li>
              ))}
              {PRODUCT_LOCALES.filter((l) => l !== locale).map((l) => (
                <li key={l}>
                  <a href={PRODUCT_PATH[l]} hrefLang={l} lang={l}>
                    {LANG_NAMES[l]}
                  </a>
                </li>
              ))}
            </ul>
            <p>{t.foot.made}</p>
          </div>
        </div>
      </footer>

      <WhatsAppCorner href={agent} label={t.social.corner} />
    </div>
  );
}
