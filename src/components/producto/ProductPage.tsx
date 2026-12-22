import AllokLogo from "@/components/brand/AllokLogo";
import { penFonts } from "@/components/pen/fonts";
import ProductTabs from "@/components/producto/ProductTabs";
import { whatsappUrl } from "@/lib/contact";
import { CRM_APP_URL } from "@/lib/crm-app";
import { isSelfServe, registerUrl, soldPlans, type Plan } from "@/lib/plans";
import {
  HBR_SOURCE,
  PLAN_NAMES,
  PRODUCT_COPY,
  PRODUCT_LOCALES,
  PRODUCT_PATH,
  money,
  productPlans,
  type ProductCopy,
  type ProductLocale,
  type TabId,
} from "@/lib/producto";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "./producto.css";

// La página de producto de allok, a la altura de evolutionfoundation.com.br
// (pedido de Adrián, 22 de diciembre de 2026). El texto vive en lib/producto.ts
// y los precios en lib/plans.ts; aquí solo se arma.

const LANG_NAMES: Record<ProductLocale, string> = { es: "Español", en: "English" };

/** Una frase con su palabra en cursiva azul, como las de Evolution en verde. */
function Lead({ parts }: { parts: [string, string, string] }) {
  return (
    <>
      {parts[0]}
      <em>{parts[1]}</em>
      {parts[2]}
    </>
  );
}

function trialHref(locale: ProductLocale): string {
  const url = new URL(`${CRM_APP_URL}/register`);
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "producto");
  url.searchParams.set("utm_campaign", `producto-${locale}`);
  return url.toString();
}

function planHref(plan: Plan, t: ProductCopy, locale: ProductLocale): string {
  if (isSelfServe() && plan.appPlan && soldPlans().includes(plan.appPlan)) return registerUrl(plan.appPlan);
  if (!plan.appPlan) return whatsappUrl(t.whatsapp.custom);
  return whatsappUrl(t.whatsapp.plan(PLAN_NAMES[locale][plan.key] ?? plan.name));
}

function Check() {
  return (
    <svg className="pd-check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.4l2.7 2.6 5.7-6" />
    </svg>
  );
}

function Icon({ name }: { name: "clock" | "repeat" | "lost" | "shield" | "key" | "undo" }) {
  const paths: Record<typeof name, string> = {
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
    lost: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z M9 9h.01M15 9h.01M9 13c1.5-1 4.5-1 6 0",
    shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6Z M8.5 12l2.5 2.5 4.5-5",
    key: "M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-3h3l1.1-1.1A4 4 0 0 1 15 7Z M16 8h.01",
    undo: "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
  };
  return (
    <svg className="pd-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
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
      <div className="pd-orb is-a" />
      <div className="pd-orb is-b" />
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
      {t.hero.chips.map((chip, i) => (
        <span key={chip} className={`pd-chip is-${i}`}>
          <span className="pd-chip-dot" />
          {chip}
        </span>
      ))}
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
                <span key={row} className={appt ? (appt.label === "Google Calendar" ? "pd-slot is-gcal" : "pd-slot is-on") : "pd-slot"}>
                  {appt?.label}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="pd-synced">
        <span className="pd-chip-dot" /> {m.synced}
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
  const talk = whatsappUrl(t.whatsapp.talk);
  const trial = trialHref(locale);

  return (
    <div className={`pd ${penFonts}`} lang={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(t.faq.items.map((f) => ({ q: f.q, a: f.a })))) }}
      />
      <a className="pd-skip" href="#pd-main">
        {locale === "es" ? "Saltar al contenido" : "Skip to content"}
      </a>

      <header className="pd-header">
        <div className="pd-wrap pd-header-row">
          <a href={PRODUCT_PATH[locale]} className="pd-brand" aria-label="allok">
            <AllokLogo state="activo" size={22} />
          </a>
          <nav className="pd-nav" aria-label={t.nav.product}>
            <a href="#que-trae">{t.nav.product}</a>
            <a href="#como-funciona">{t.nav.how}</a>
            <a href="#planes">{t.nav.plans}</a>
            <a href="#preguntas">{t.nav.faq}</a>
          </nav>
          <div className="pd-header-actions">
            <a className="pd-signin" href={`${CRM_APP_URL}/login`}>
              {t.nav.signIn}
            </a>
            <LangSwitch locale={locale} label={t.nav.language} />
            <a className="pd-btn is-small" href="#planes">
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="pd-main">
        {/* Portada */}
        <section className="pd-hero" aria-labelledby="pd-title">
          <div className="pd-wrap pd-hero-grid">
            <div className="pd-hero-text">
              <p className="pd-eyebrow">
                <span className="pd-chip-dot" />
                {t.hero.eyebrow}
              </p>
              <h1 id="pd-title" className="pd-h1">
                <Lead parts={t.hero.title} />
              </h1>
              <p className="pd-lede">
                {t.hero.sub}
                <strong>{t.hero.subStrong}</strong>
              </p>
              <div className="pd-cta-row">
                <a className="pd-btn" href="#planes">
                  {t.hero.primary}
                </a>
                <a className="pd-btn is-ghost" href={trial}>
                  {t.hero.secondary}
                </a>
              </div>
              <p className="pd-fine">{t.hero.note}</p>
            </div>
            <HeroChat t={t} />
          </div>
        </section>

        {/* Por qué confiar */}
        <section className="pd-trust" aria-labelledby="pd-trust-title">
          <div className="pd-wrap">
            <p id="pd-trust-title" className="pd-kicker is-center">
              {t.trust.label}
            </p>
            <div className="pd-trust-grid">
              <div className="pd-badge">
                <span className="pd-badge-seal" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1L2.7 15.5l1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3Z" />
                    <path className="pd-badge-tick" d="M8.3 12.2l2.5 2.4 4.9-5.2" />
                  </svg>
                </span>
                <span>
                  <strong>{t.trust.badgeTop}</strong>
                  <small>{t.trust.badgeBottom}</small>
                </span>
              </div>
              {t.trust.items.map((item, i) => (
                <div key={item.title} className="pd-trust-item">
                  <Icon name={(["key", "undo", "shield"] as const)[i] ?? "shield"} />
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 Lo que está pasando */}
        <section className="pd-section" aria-labelledby="pd-now-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <p className="pd-kicker">{t.now.label}</p>
              <h2 id="pd-now-title" className="pd-h2">
                <Lead parts={t.now.title} />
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
          </div>
        </section>

        {/* 02 El problema */}
        <section className="pd-section is-wash" aria-labelledby="pd-pain-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <p className="pd-kicker">{t.pain.label}</p>
              <h2 id="pd-pain-title" className="pd-h2">
                <Lead parts={t.pain.title} />
              </h2>
              <p className="pd-sub">{t.pain.sub}</p>
            </header>
            <div className="pd-pains">
              {t.pain.cards.map((c, i) => (
                <article key={c.title} className={`pd-card pd-pain is-${i}`}>
                  <Icon name={(["clock", "repeat", "lost"] as const)[i] ?? "clock"} />
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 La solución */}
        <section className="pd-section" aria-labelledby="pd-solution-title">
          <div className="pd-wrap">
            <div className="pd-solution">
              <p className="pd-kicker is-light">{t.solution.label}</p>
              <h2 id="pd-solution-title" className="pd-h2">
                <Lead parts={t.solution.title} />
              </h2>
              <p className="pd-sub">{t.solution.body}</p>
              <ul className="pd-pills">
                {t.solution.pills.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a className="pd-btn is-light" href="#planes">
                {t.solution.cta}
              </a>
            </div>
          </div>
        </section>

        {/* 04 Cómo funciona */}
        <section className="pd-section" id="como-funciona" aria-labelledby="pd-how-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <p className="pd-kicker">{t.how.label}</p>
              <h2 id="pd-how-title" className="pd-h2">
                <Lead parts={t.how.title} />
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
              <Icon name="shield" />
              {t.how.note}
            </p>
          </div>
        </section>

        {/* 05 Qué trae */}
        <section className="pd-section is-wash" id="que-trae" aria-labelledby="pd-inside-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <p className="pd-kicker">{t.inside.label}</p>
              <h2 id="pd-inside-title" className="pd-h2">
                <Lead parts={t.inside.title} />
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

        {/* 06 Planes */}
        <section className="pd-section" id="planes" aria-labelledby="pd-plans-title">
          <div className="pd-wrap">
            <header className="pd-head">
              <p className="pd-kicker">{t.plans.label}</p>
              <h2 id="pd-plans-title" className="pd-h2">
                <Lead parts={t.plans.title} />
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
                      <a className={plan.featured ? "pd-btn is-block" : "pd-btn is-block is-ghost"} href={planHref(plan, t, locale)}>
                        {copy.cta}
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

        {/* 07 Preguntas */}
        <section className="pd-section is-wash" id="preguntas" aria-labelledby="pd-faq-title">
          <div className="pd-wrap pd-faq-grid">
            <header className="pd-head is-left">
              <p className="pd-kicker">{t.faq.label}</p>
              <h2 id="pd-faq-title" className="pd-h2">
                <Lead parts={t.faq.title} />
              </h2>
            </header>
            <div className="pd-faq">
              {t.faq.items.map((f) => (
                <details key={f.q}>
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
        <section className="pd-close" aria-labelledby="pd-close-title">
          <div className="pd-wrap">
            <h2 id="pd-close-title" className="pd-h2">
              <Lead parts={t.close.title} />
            </h2>
            <p className="pd-sub">{t.close.sub}</p>
            <div className="pd-cta-row is-center">
              <a className="pd-btn is-light" href="#planes">
                {t.close.primary}
              </a>
              <a className="pd-btn is-outline-light" href={talk}>
                {t.close.secondary}
              </a>
            </div>
            <p className="pd-fine">{t.close.note}</p>
          </div>
        </section>
      </main>

      <footer className="pd-foot">
        <div className="pd-wrap pd-foot-row">
          <div>
            <AllokLogo state="activo" size={20} />
            <p>{t.foot.tagline}</p>
          </div>
          <nav aria-label="allok">
            {t.foot.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="pd-wrap pd-foot-base">
          <p>
            © {new Date().getFullYear()} allok · {t.foot.rights}
          </p>
          <p>{t.foot.made}</p>
        </div>
      </footer>
    </div>
  );
}
