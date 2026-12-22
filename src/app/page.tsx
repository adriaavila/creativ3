import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import Abanico from "@/components/buenas-manos/Abanico";
import Manos3D from "@/components/buenas-manos/Manos3D";
import Trazo from "@/components/buenas-manos/Trazo";
import { penFonts } from "@/components/pen/fonts";
import { PREGUNTAS, WA_HOLA } from "@/lib/agencia-web";
import { APPS, CONFIANZA, ESPALDA, HECHO_ASI, IAS, META, PIE, SERVICIOS, TRAZO, WA_FINAL, WEBS } from "@/lib/buenas-manos";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/buenas-manos.css";

// La portada de allok.fun: «Tu negocio, en buenas manos» (Adrián, 22 de diciembre de 2026).
const TITULO = "allok · Tu negocio, en buenas manos";
const DESCRIPCION = "Adrián Ávila hace apps, webs y agentes de IA para negocios, desde US$500 con precio cerrado. Mira Rei, Nodria, allok CRM y AI Networking.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "/", siteName: "allok", type: "website", locale: "es", images: [{ url: "/hero/3d/compartir.jpg", width: 1200, height: 630, alt: "Dos manos, una humana y una de robot, sostienen el logo de allok" }] },
  twitter: { card: "summary_large_image" },
};

const fuera = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const LUCES = APPS.map((a) => ({ pantalla: a.pantalla, color: a.color }));
const SIN_APPS: typeof LUCES = [];

/** Las manos con el logo, en foto: lo que se ve sin WebGL, con ahorro de datos o con movimiento reducido. */
function ManosQuietas() {
  return (
    <>
      <Image className="bm-quieta bm-ancha" src="/hero/3d/logo-ancha.webp" alt="" width={1920} height={1147} sizes="100vw" />
      <Image className="bm-quieta bm-alta" src="/hero/3d/logo-alta.webp" alt="" width={780} height={1560} sizes="100vw" />
    </>
  );
}

export default function Portada() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(PREGUNTAS.map((p) => ({ q: p.q, a: p.a })))) }} />
      <header className="bm-top">
        <Link className="bm-marca" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </Link>
        <nav aria-label="Principal">
          <a href="#apps">Apps</a>
          <a href="#webs">Webs</a>
          <a href="#servicios">Servicios</a>
          <a href="#como">Cómo trabajo</a>
          <a className="bm-top-cta" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
            Hablemos
          </a>
        </nav>
      </header>

      <main>
        <div className="bm-pista" id="bm-pista">
          <Manos3D apps={LUCES} espalda={ESPALDA} pista="bm-pista" />

          <section className="bm-panel bm-hero" data-panel data-activo aria-labelledby="bm-titulo">
            {/* Solo se descargan cuando no hay 3D: movimiento reducido, ahorro de datos o sin WebGL. */}
            <ManosQuietas />
            <div className="bm-fijo">
              <h1 id="bm-titulo" className="bm-h1">
                Tu negocio, en buenas manos.
              </h1>
              <div className="bm-hero-pie">
                <p>Hago las apps, las webs y los agentes de IA que tu negocio usa todos los días.</p>
                <a className="bm-btn" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
                  Cuéntame tu negocio
                </a>
              </div>
            </div>
          </section>

          <div id="apps">
            {APPS.map((a) => (
              <section key={a.id} id={a.id} className="bm-panel bm-app" data-panel aria-labelledby={`${a.id}-t`}>
                <div className="bm-fijo">
                  <div className="bm-app-izq">
                    <h2 id={`${a.id}-t`} className="bm-app-nombre">
                      {a.nombre}
                    </h2>
                    <p className="bm-app-frase">{a.frase}</p>
                  </div>
                  <Image className="bm-app-foto" src={a.pantalla} alt={a.alt} width={747} height={1602} sizes="280px" />
                  <div className="bm-app-der">
                    <ul>
                      {a.hechos.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <p className="bm-app-estado">{a.estado}</p>
                    {a.enlace ? (
                      <a className="bm-enlace" href={a.enlace.href} {...(a.enlace.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {a.enlace.texto}
                      </a>
                    ) : null}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        <section id="webs" className="bm-webs" aria-labelledby="bm-webs-t">
          <div className="bm-ancho bm-cabeza">
            <h2 id="bm-webs-t" className="bm-h2">
              Y una buena mano de webs.
            </h2>
            <p>Siete sitios que hice. Toca una carta y se abre.</p>
          </div>
          <Abanico webs={WEBS} />
        </section>

        <section id="como" className="bm-como" aria-labelledby="bm-como-t">
          <div className="bm-ancho">
            <h2 id="bm-como-t" className="bm-h2">
              Con IA, sin levantar el lápiz.
            </h2>
            <Trazo pasos={TRAZO} />
            <div className="bm-hecho">
              <p>
                {HECHO_ASI.texto}{" "}
                <a className="bm-enlace" href={HECHO_ASI.enlace.href} {...fuera(HECHO_ASI.enlace.href)}>
                  {HECHO_ASI.enlace.texto}
                </a>
              </p>
              <div className="bm-ias">
                <p>¿Dudas de mí? Pregúntale a tu IA.</p>
                <ul>
                  {IAS.map((ia) => (
                    <li key={ia.nombre}>
                      <a href={ia.href} {...fuera(ia.href)}>
                        {ia.nombre}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="bm-servicios" aria-labelledby="bm-serv-t">
          <div className="bm-ancho">
            <h2 id="bm-serv-t" className="bm-h2">
              ¿En qué te doy una mano?
            </h2>
            <ul>
              {SERVICIOS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <span className="bm-serv-nombre">{s.nombre}</span>
                    <span className="bm-serv-det">{s.detalle}</span>
                    <span className="bm-serv-precio">{s.precio}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="bm-fina">Tocas uno y se abre WhatsApp con el mensaje listo. El agente tiene su propia página.</p>
          </div>
        </section>

        <section id="confianza" className="bm-confianza" aria-labelledby="bm-conf-t">
          <div className="bm-ancho bm-conf">
            <div>
              <h2 id="bm-conf-t" className="bm-h2">
                {META.titulo}
              </h2>
              <p className="bm-conf-cuerpo">{META.cuerpo}</p>
              <p className="bm-fina">{META.nota}</p>
            </div>
            <dl>
              {CONFIANZA.map((c) => (
                <div key={c.titulo}>
                  <dt>{c.titulo}</dt>
                  <dd>{c.cuerpo}</dd>
                </div>
              ))}
            </dl>
            <div className="bm-preguntas">
              {PREGUNTAS.map((p) => (
                <details key={p.q}>
                  <summary>{p.q}</summary>
                  <p>{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bm-pie" id="bm-pie">
        <Manos3D apps={SIN_APPS} espalda={ESPALDA} pista="bm-pie" alVer />
        <ManosQuietas />
        <div className="bm-pie-cierre" data-panel data-activo>
          <h2>Déjalo en buenas manos.</h2>
          <a className="bm-btn" href={WA_FINAL} target="_blank" rel="noopener noreferrer">
            Cuéntame tu negocio
          </a>
        </div>
        <div className="bm-pie-base">
          <p>
            allok es la empresa de una persona, Adrián Ávila, y sus agentes de IA.
          </p>
          <nav aria-label="Pie de página">
            {PIE.map((c) => (
              <div key={c.titulo}>
                <p>{c.titulo}</p>
                {c.enlaces.map(([texto, href]) => (
                  <a key={href} href={href} {...fuera(href)}>
                    {texto}
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <p className="bm-pie-legal">
            <Link href="/es/privacidad">Privacidad</Link>
            <Link href="/es/terminos">Términos</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
