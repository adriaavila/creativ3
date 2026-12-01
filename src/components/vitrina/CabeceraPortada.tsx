import { WordmarkSvg } from "@/components/ak/Brand";

/** Cabecera estática con acceso a la galería y al agente de WhatsApp. */
export default function CabeceraPortada() {
  return (
    <header className="header header-portada" data-theme="ink">
      {/* Lo primero que alcanza el teclado; fuera de la vista hasta entonces. */}
      <a className="btn btn-primary saltar" href="#contenido">
        Skip to content
      </a>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a propósito: la portada no carga next/link (JS) */}
      <a className="wordmark" href="/" aria-label="allok, home">
        <WordmarkSvg />
      </a>
      <nav className="portada-nav" aria-label="Main">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- la portada usa navegación HTML */}
        <a className="btn btn-link" href="/gallery">Gallery</a>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- la portada usa navegación HTML */}
        <a className="btn btn-link" href="/agente-whatsapp">WhatsApp agent</a>
      </nav>
    </header>
  );
}
