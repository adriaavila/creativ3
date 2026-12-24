import Link from "next/link";
import type { ReactNode } from "react";
import Cabecera from "@/components/buenas-manos/Cabecera";
import Pie from "@/components/buenas-manos/Pie";
import { penFonts } from "@/components/pen/fonts";
import type { Idioma } from "@/lib/idioma";
import type { Locale, Messages } from "@/lib/i18n";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";
import "@/components/buenas-manos/historias.css";
import "./legal.css";

const OTRO = {
  privacy: { es: "/en/privacy", en: "/es/privacidad" },
  terms: { es: "/en/terms", en: "/es/terminos" },
} as const;

export default function LegalPage({ locale, messages, type }: { locale: Locale; messages: Messages; type: "privacy" | "terms" }) {
  const title = type === "privacy" ? messages.legal.privacyTitle : messages.legal.termsTitle;
  const sections = type === "privacy" ? messages.legal.privacy : messages.legal.terms;
  return (
    <LegalShell idioma={locale} cambia={OTRO[type][locale]} title={title} updated={messages.legal.updated} sections={sections}>
      {type === "privacy" && locale === "es" ? <Link href="/eliminacion-de-datos">Cómo pedir que borremos tus datos</Link> : null}
    </LegalShell>
  );
}

/** El molde de toda página legal: privacidad, términos y eliminación de datos. `cambia`: la misma página en el otro idioma. */
export function LegalShell({
  idioma = "es",
  cambia,
  title,
  updated,
  sections,
  children,
}: {
  idioma?: Idioma;
  cambia: string;
  title: string;
  updated?: string;
  sections: ReadonlyArray<readonly [string, ReactNode] | readonly string[]>;
  children?: ReactNode;
}) {
  return (
    <div className={`pen bm ${penFonts}`} lang={idioma}>
      <Cabecera idioma={idioma} cambia={cambia} />
      <main>
        <header className="bm-abre lg-abre">
          <h1 className="bm-h1">{title}</h1>
          {updated ? <p>{updated}</p> : null}
        </header>
        <div className="bm-relato lg-texto" data-claro>
          {sections.map(([titulo, cuerpo]) => (
            <section key={titulo}>
              <h2>{titulo}</h2>
              <div>{cuerpo}</div>
            </section>
          ))}
          {children}
        </div>
      </main>
      <Pie idioma={idioma} cambia={cambia} manos={false} />
    </div>
  );
}
