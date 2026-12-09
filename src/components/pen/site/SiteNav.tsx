"use client";

import { useEffect, useRef, useState } from "react";
import { WordmarkSvg } from "@/components/ak/Brand";
import { MENUS, NAV, SITE_HUMAN, SITE_LOGIN, SITE_REGISTER, type MenuLink } from "@/lib/pen-site";

/**
 * La barra del sitio, como la de Sentry: tres menús grandes (Producto,
 * Soluciones, Recursos), el precio a la vista, «Entrar», hablar con una
 * persona y «Empieza gratis». Sobre la portada oscura va clara; sobre el
 * papel, en tinta. En el celular, un botón abre todo el mapa en una hoja.
 */
export default function SiteNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [onInk, setOnInk] = useState(true);
  const bar = useRef<HTMLElement>(null);

  // ¿Qué hay debajo de la barra: la portada oscura o el papel?
  useEffect(() => {
    const hero = document.getElementById("inicio");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const h = bar.current?.offsetHeight ?? 64;
      setOnInk(!!hero && hero.getBoundingClientRect().bottom > h);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Escape cierra; un toque fuera de la barra, también.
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

  const paper = !onInk || open !== null || sheet;

  return (
    <>
      <header
        ref={bar}
        className="site-top"
        data-on={paper ? "paper" : "ink"}
        data-open={open !== null || sheet ? "" : undefined}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setOpen(null);
        }}
      >
        <div className="site-top-row">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
          <a className="site-wordmark" href="/prototipos/sitio" aria-label="allok, inicio" onClick={close}>
            <WordmarkSvg />
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
          <a className="site-proto" href="/prototipos" title="Volver a las variantes">
            Prototipo
          </a>

          <nav className="site-menus" aria-label="Principal">
            <ul>
              {MENUS.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-expanded={open === m.id}
                    aria-controls={`menu-${m.id}`}
                    onClick={() => setOpen(open === m.id ? null : m.id)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setOpen(m.id);
                    }}
                  >
                    {m.label}
                    <span className="site-caret" aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <a href="#precio" onClick={close} onPointerEnter={() => setOpen(null)}>
                  {NAV.price}
                </a>
              </li>
            </ul>
          </nav>

          <div className="site-top-actions">
            <a className="site-top-link is-wide" href={SITE_LOGIN}>
              {NAV.login}
            </a>
            <a className="site-top-link is-wide" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
              {NAV.human}
            </a>
            <a className="site-top-btn" href={SITE_REGISTER}>
              {NAV.start}
            </a>
            <button
              type="button"
              className="site-burger"
              aria-expanded={sheet}
              aria-controls="site-sheet"
              onClick={() => {
                setOpen(null);
                setSheet(!sheet);
              }}
            >
              {sheet ? NAV.close : NAV.menu}
            </button>
          </div>
        </div>

        {MENUS.map((m) => (
          <div key={m.id} id={`menu-${m.id}`} className="site-mega" hidden={open !== m.id}>
            <div className="site-mega-in">
              {m.groups.map((g) => (
                <div key={g.title} className="site-mega-group">
                  <p className="site-mega-title">{g.title}</p>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.label}>
                        <MenuItem link={l} onPick={close} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <a className="site-mega-feature" href={m.feature.href} onClick={close}>
                <span className="site-mega-feature-title">{m.feature.title}</span>
                <span className="site-mega-feature-body">{m.feature.body}</span>
                <span className="site-mega-feature-cta">{m.feature.cta}</span>
              </a>
            </div>
          </div>
        ))}
      </header>

      {/* Fuera de la barra: así lo fijo se mide contra la pantalla, no contra la barra. */}
      <div id="site-sheet" className="site-sheet" hidden={!sheet}>
        {MENUS.map((m) => (
          <details key={m.id} className="site-sheet-menu">
            <summary>{m.label}</summary>
            {m.groups.map((g) => (
              <div key={g.title} className="site-mega-group">
                <p className="site-mega-title">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <MenuItem link={l} onPick={close} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        ))}
        <a className="site-sheet-link" href="#precio" onClick={close}>
          {NAV.price}
        </a>
        <a className="site-sheet-link" href={SITE_LOGIN}>
          {NAV.login}
        </a>
        <div className="site-sheet-actions">
          <a className="pen-btn" href={SITE_REGISTER}>
            {NAV.start}
          </a>
          <a className="pen-link" href={SITE_HUMAN} target="_blank" rel="noopener noreferrer">
            {NAV.human}
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <a> simple, sin JS de next/link */}
        <a className="site-sheet-proto" href="/prototipos">
          Esto es un prototipo. Volver a las variantes
        </a>
      </div>

    </>
  );
}

function MenuItem({ link, onPick }: { link: MenuLink; onPick: () => void }) {
  return (
    <a className="site-mega-link" href={link.href} onClick={onPick}>
      <span className="site-mega-label">
        {link.label}
        {link.soon ? <span className="site-soon">pronto</span> : null}
      </span>
      {link.note ? <span className="site-mega-note">{link.note}</span> : null}
    </a>
  );
}
