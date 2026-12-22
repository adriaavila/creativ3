import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Abanico from "@/components/buenas-manos/Abanico";
import Cabecera from "@/components/buenas-manos/Cabecera";
import DosLectores from "@/components/buenas-manos/DosLectores";
import Lapiz from "@/components/buenas-manos/Lapiz";
import Manos3D from "@/components/buenas-manos/Manos3D";
import ManosQuietas from "@/components/buenas-manos/ManosQuietas";
import Pie from "@/components/buenas-manos/Pie";
import Pregunta from "@/components/buenas-manos/Pregunta";
import TeConocen from "@/components/buenas-manos/TeConocen";
import WhatsAppFijo from "@/components/buenas-manos/WhatsAppFijo";
import { penFonts } from "@/components/pen/fonts";
import { PREGUNTAS, WA_HOLA } from "@/lib/agencia-web";
import { APPS, CONFIANZA, ESPALDA, EXPERIENCIAS, HECHO_ASI, META, PREGUNTA_POR_MI, RECONOCER, RESPUESTAS_CRM, SERVICIOS, TRAZO } from "@/lib/buenas-manos";
import { IAS } from "@/lib/buenas-manos-cliente";
import { llmsTxt } from "@/lib/llms";
import { PREGUNTA_CRM } from "@/lib/pregunta-crm";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import "@/components/pen/pen.css";
import "@/components/buenas-manos/escenario.css";
import "@/components/buenas-manos/buenas-manos.css";

// La portada de allok.fun: «Suéltalo. Está en buenas manos.» (Adrián, 22 de diciembre de 2026).
const TITULO = "allok · Apps, experiencias y agentes de IA para tu negocio";
const DESCRIPCION = "Un ingeniero que entra en tu operación y construye las apps, experiencias y agentes de IA que te dan resultados. Desde US$500, con precio cerrado.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: "/" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "/", siteName: "allok", type: "website", locale: "es", images: [{ url: "/hero/manos/compartir-sueltalo.jpg", width: 1200, height: 630, alt: "Dos manos, una humana y una de robot, sostienen el logo de allok" }] },
  twitter: { card: "summary_large_image" },
};

const fuera = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const LUCES = APPS.map((a) => ({ pantalla: a.pantalla, color: a.color }));
const CRM = PREGUNTA_CRM.es;
/** Las tres preguntas sugeridas, en el orden del CRM. */
const RESPUESTAS = Object.fromEntries(CRM.box.chips.map((q) => [q, q === CRM.box.question ? CRM.box.answer : RESPUESTAS_CRM[q]!]));
/** El principio del /llms.txt de verdad: lo que una IA lee de esta página. */
const LLMS = llmsTxt().split("\n").slice(0, 22).join("\n");

export default function Portada() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(PREGUNTAS.map((p) => ({ q: p.q, a: p.a })))) }} />
      <Cabecera />

      <main>
        <div className="bm-pista" id="bm-pista">
          <Manos3D apps={LUCES} espalda={ESPALDA} pista="bm-pista" />

          <section className="bm-panel bm-hero" data-panel data-activo aria-labelledby="bm-titulo">
            {/* Solo se descargan cuando no hay 3D: movimiento reducido, ahorro de datos o sin WebGL. */}
            <ManosQuietas />
            <div className="bm-fijo">
              <h1 id="bm-titulo" className="bm-h1">
                <span>Suéltalo. </span>
                <span>Está en buenas manos.</span>
              </h1>
              <div className="bm-hero-pie">
                <p>Entro en tu operación y construyo las apps, experiencias y agentes de IA que te dan resultados.</p>
                <a className="bm-btn" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
                  Cuéntame tu negocio
                </a>
              </div>
            </div>
          </section>

          <Lapiz titulo="Con IA, sin levantar el lápiz." pasos={TRAZO} />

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

        <section id="pregunta" className="bm-pregunta" aria-labelledby="bm-preg-t">
          <div className="bm-ancho">
            <div className="bm-pregunta-cab">
              <h2 id="bm-preg-t" className="bm-h2">
                Pregúntale a tu CRM.
              </h2>
              <p>Tu CRM vio cada chat, cada cita y cada venta. Le escribes como a un socio y te dice por dónde arrancar.</p>
            </div>
            <Pregunta respuestas={RESPUESTAS} primera={CRM.box.question} probar={{ texto: "Pruébalo con tu negocio", href: "/agente-whatsapp#tu-demo" }} />
            <ul className="bm-pregunta-notas">
              {CRM.points.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  <span>{p.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experiencias" className="bm-webs" data-claro aria-labelledby="bm-webs-t">
          <div className="bm-ancho bm-cabeza">
            <h2 id="bm-webs-t" className="bm-h2">
              Una buena mano de experiencias.
            </h2>
            <p>Diseño lo que siente quien llega y lo que tu negocio se lleva. Toca una carta y se abre.</p>
          </div>
          <Abanico cartas={EXPERIENCIAS} />
          <p className="bm-webs-mas">
            <Link className="bm-enlace" href="/casos">
              Leer las historias completas
            </Link>
          </p>
        </section>

        <section id="ia" className="bm-ia" data-claro aria-labelledby="bm-ia-t">
          <div className="bm-ancho">
            <div className="bm-cabeza">
              <h2 id="bm-ia-t" className="bm-h2">
                Que te encuentren las IA y los buscadores.
              </h2>
              <p>A tu negocio ahora lo leen dos: una persona y una IA que le contesta a otra persona. Diseño para las dos.</p>
            </div>
            <div className="bm-ia-dos">
              <DosLectores texto={LLMS} />
              <TeConocen />
            </div>
            <ol className="bm-reconocer">
              {RECONOCER.map((r) => (
                <li key={r.titulo}>
                  <h3>{r.titulo}</h3>
                  <p>{r.cuerpo}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="servicios" className="bm-servicios" data-azul aria-labelledby="bm-serv-t">
          <div className="bm-ancho">
            <h2 id="bm-serv-t" className="bm-h2">
              ¿En qué te doy una mano?
            </h2>
            <p className="bm-serv-fde">
              Trabajo como forward deployed engineer: entro en tu operación, construyo ahí mismo y termino cuando tu equipo lo usa.{" "}
              <Link className="bm-enlace" href="/a-medida">
                Cómo trabajo
              </Link>
            </p>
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

        <section id="confianza" className="bm-confianza" data-claro aria-labelledby="bm-conf-t">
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
                      <a href={ia.abre + encodeURIComponent(PREGUNTA_POR_MI)} target="_blank" rel="noopener noreferrer">
                        {ia.nombre}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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

      <Pie />
      <WhatsAppFijo />
    </div>
  );
}
