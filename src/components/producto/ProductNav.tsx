"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import type { NavLink, NavMenu } from "@/lib/producto";

/**
 * La barra de la página de producto, a partir de la del sitio (SiteNav): tres
 * menús grandes, «Planes» a la vista y, a la derecha, lo que cierra: entrar,
 * hablar con una persona y empezar gratis.
 *
 * Pensada para SEO: todos los enlaces de los menús están en el HTML desde el
 * servidor (los paneles solo se esconden con `hidden`), así que Google sigue
 * las páginas por sector, las comparaciones y el precio sin ejecutar nada.
 * En el celular, «Menú» abre el mismo mapa en una hoja.
 */
type Props = {
  menus: NavMenu[];
  labels: { main: string; plans: string; signIn: string; human: string; start: string; menu: string; close: string };
  home: string;
  login: string;
  agent: string;
  start: string;
  /** Las páginas internas que no existen en este idioma llevan `hrefLang`. */
  locale: "es" | "en";
  lang: ReactNode;
  /** Las redes, al final de la hoja del celular (como el menú de la portada). */
  social?: ReactNode;
};

export default function ProductNav({ menus, labels, home, login, agent, start, locale, lang, social }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setSheet(false);
    };
    const onDown = (e: PointerEvent) => {
      if (bar.current && !bar.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, sheet]);

  // Con la hoja abierta, la página de atrás no se mueve.
  useEffect(() => {
    if (!sheet) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [sheet]);

  const close = () => {
    setOpen(null);
    setSheet(false);
  };

  return (
    <header
      ref={bar}
      className="pd-header"
      data-open={open !== null || sheet ? "" : undefined}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(null);
      }}
    >
      <div className="pd-wrap pd-header-row">
        <a className="pd-brand" href={home} aria-label="allok" onClick={close}>
          <WordmarkSvg />
        </a>

        <nav className="pd-menus" aria-label={labels.main}>
          <ul>
            {menus.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  aria-expanded={open === m.id}
                  aria-controls={`pd-menu-${m.id}`}
                  onClick={() => setOpen(open === m.id ? null : m.id)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setOpen(m.id);
                  }}
                >
                  {m.label}
                  <svg className="pd-caret" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </li>
            ))}
            <li>
              <a href="#planes" onClick={close} onPointerEnter={() => setOpen(null)}>
                {labels.plans}
              </a>
            </li>
          </ul>
        </nav>

        <div className="pd-header-actions">
          <a className="pd-top-link is-wide" href={login}>
            {labels.signIn}
          </a>
          <a className="pd-top-link is-wa" href={agent} target="_blank" rel="noopener noreferrer">
            <WaGlyph />
            <span>{labels.human}</span>
          </a>
          {lang}
          <a className="pd-btn is-small" href={start}>
            {labels.start}
          </a>
          <button
            type="button"
            className="pd-burger"
            aria-expanded={sheet}
            aria-controls="pd-sheet"
            onClick={() => {
              setOpen(null);
              setSheet(!sheet);
            }}
          >
            <span className="pd-burger-lines" aria-hidden="true" />
            <span className="pd-burger-label">{sheet ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>

      {menus.map((m) => (
        <div key={m.id} id={`pd-menu-${m.id}`} className="pd-mega" hidden={open !== m.id}>
          <div className="pd-wrap pd-mega-in">
            {m.groups.map((g) => (
              <div key={g.title} className="pd-mega-group">
                <p className="pd-mega-title">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <MenuItem link={l} locale={locale} onPick={close} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a className="pd-mega-feature" href={m.feature.href} hrefLang={langOf(m.feature.href, locale)} onClick={close}>
              <span className="pd-mega-feature-title">{m.feature.title}</span>
              <span className="pd-mega-feature-body">{m.feature.body}</span>
              <span className="pd-mega-feature-cta">
                {m.feature.cta} <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
      ))}

      <div id="pd-sheet" className="pd-sheet" hidden={!sheet}>
        <div className="pd-wrap">
          {menus.map((m) => (
            <details key={m.id} className="pd-sheet-menu">
              <summary>
                {m.label}
                <svg className="pd-caret" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              {m.groups.map((g) => (
                <div key={g.title} className="pd-mega-group">
                  <p className="pd-mega-title">{g.title}</p>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.label}>
                        <MenuItem link={l} locale={locale} onPick={close} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          ))}
          <a className="pd-sheet-link" href="#planes" onClick={close}>
            {labels.plans}
          </a>
          <a className="pd-sheet-link" href={login}>
            {labels.signIn}
          </a>
          <div className="pd-sheet-actions">
            <a className="pd-btn is-block" href={start}>
              {labels.start}
            </a>
            <a className="pd-btn is-block is-ghost" href={agent} target="_blank" rel="noopener noreferrer">
              <WaGlyph />
              {labels.human}
            </a>
          </div>
          {social}
        </div>
      </div>
    </header>
  );
}

/** Las páginas del sitio que solo existen en español, vistas desde /en/product. */
function langOf(href: string, locale: "es" | "en"): string | undefined {
  if (locale !== "en" || !href.startsWith("/") || href.startsWith("/en/") || href.endsWith(".txt")) return undefined;
  return "es";
}

function MenuItem({ link, locale, onPick }: { link: NavLink; locale: "es" | "en"; onPick: () => void }) {
  return (
    <a className="pd-mega-link" href={link.href} hrefLang={langOf(link.href, locale)} onClick={onPick}>
      <span className="pd-mega-label">{link.label}</span>
      {link.note ? <span className="pd-mega-note">{link.note}</span> : null}
    </a>
  );
}

/** Un globo de chat con teléfono, dibujado aquí: no es el logo de WhatsApp. */
function WaGlyph() {
  return (
    <svg className="pd-wa" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 19.5l1.2-3.9A8 8 0 1 1 8.6 18.5Z" />
      <path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.6.4-3-.3a8.3 8.3 0 0 1-3.8-3.8c-.7-1.4-.6-2.4-.3-3Z" />
    </svg>
  );
}
