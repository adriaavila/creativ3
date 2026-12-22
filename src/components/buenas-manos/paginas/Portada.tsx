import Image from "next/image";
import Link from "next/link";
import { preguntas } from "@/lib/agencia-web.en";
import { ESPALDA } from "@/lib/buenas-manos";
import { IAS, waHola } from "@/lib/buenas-manos-cliente";
import { textos } from "@/lib/buenas-manos.en";
import { enlaceA, ruta, type Idioma } from "@/lib/idioma";
import { llmsTxt, llmsTxtEn } from "@/lib/llms";
import { PREGUNTA_CRM } from "@/lib/pregunta-crm";
import { faqJsonLd, jsonLdHtml } from "@/lib/seo";
import Abanico from "../Abanico";
import DosLectores from "../DosLectores";
import Lapiz from "../Lapiz";
import Manos3D from "../Manos3D";
import ManosQuietas from "../ManosQuietas";
import Marco from "../Marco";
import Pregunta from "../Pregunta";
import TeConocen from "../TeConocen";
import "../escenario.css";

/** La portada de allok.fun: «Suéltalo. Está en buenas manos.» (Adrián, 22 de diciembre de 2026). */
const T = {
  es: {
    h1: ["Suéltalo. ", "Está en buenas manos."],
    bajada: "Entro en tu operación y construyo las apps, experiencias y agentes de IA que te dan resultados.",
    boton: "Cuéntame tu negocio",
    lapiz: "Con IA, sin levantar el lápiz.",
    crm: "Pregúntale a tu CRM.",
    crmBajada: "Tu CRM vio cada chat, cada cita y cada venta. Le escribes como a un socio y te dice por dónde arrancar.",
    crmProbar: "Pruébalo con tu negocio",
    webs: "Una buena mano de experiencias.",
    websBajada: "Diseño lo que siente quien llega y lo que tu negocio se lleva. Toca una carta y se abre.",
    llega: "Quien llega",
    negocio: "El negocio",
    historias: "Leer las historias completas",
    ia: "Que te encuentren las IA y los buscadores.",
    iaBajada: "A tu negocio ahora lo leen dos: una persona y una IA que le contesta a otra persona. Diseño para las dos.",
    servicios: "¿En qué te doy una mano?",
    fde: "Trabajo como forward deployed engineer: entro en tu operación, construyo ahí mismo y termino cuando tu equipo lo usa.",
    como: "Cómo trabajo",
    fina: "Tocas uno y se abre WhatsApp con el mensaje listo. El agente tiene su propia página.",
    dudas: "¿Dudas de mí? Pregúntale a tu IA.",
  },
  en: {
    h1: ["Let go. ", "It's in good hands."],
    bajada: "I step into your operation and build the apps, experiences and AI agents that get you results.",
    boton: "Tell me about your business",
    lapiz: "With AI, I never lift the pen.",
    crm: "Ask your CRM.",
    crmBajada: "Your CRM saw every chat, every appointment and every sale. You write to it like a partner and it tells you where to start.",
    crmProbar: "Try it with your business",
    webs: "A good hand of experiences.",
    websBajada: "I design what people feel when they arrive and what your business takes home. Tap a card and it opens.",
    llega: "The visitor",
    negocio: "The business",
    historias: "Read the full stories",
    ia: "Get found by AI and search engines.",
    iaBajada: "Two readers look at your business now: a person, and an AI answering another person. I design for both.",
    servicios: "Where do you need a hand?",
    fde: "I work as a forward deployed engineer: I step into your operation, build right there and finish when your team uses it.",
    como: "How I work",
    fina: "Tap one and WhatsApp opens with the message ready. The agent has its own page, in Spanish.",
    dudas: "Not sure about me? Ask your AI.",
  },
};

export default function Portada({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  const { APPS, EXPERIENCIAS, SERVICIOS, META, TRAZO, HECHO_ASI, PREGUNTA_POR_MI, RECONOCER, RESPUESTAS_CRM, CONFIANZA } = textos(idioma);
  const faqs = preguntas(idioma);
  const crm = PREGUNTA_CRM[idioma];
  /** Las tres preguntas sugeridas, en el orden del CRM. */
  const respuestas = Object.fromEntries(crm.box.chips.map((q) => [q, q === crm.box.question ? crm.box.answer : RESPUESTAS_CRM[q]!]));
  /** El principio del /llms.txt de verdad: lo que una IA lee de esta página. */
  const llms = (idioma === "en" ? llmsTxtEn() : llmsTxt()).split("\n").slice(0, 22).join("\n");
  return (
    <Marco idioma={idioma} pagina="inicio" manos>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(faqs.map((p) => ({ q: p.q, a: p.a })))) }} />
      <div className="bm-pista" id="bm-pista">
        <Manos3D apps={APPS.map((a) => ({ pantalla: a.pantalla, color: a.color }))} espalda={ESPALDA} pista="bm-pista" />

        <section className="bm-panel bm-hero" data-panel data-activo aria-labelledby="bm-titulo">
          {/* Solo se descargan cuando no hay 3D: movimiento reducido, ahorro de datos o sin WebGL. */}
          <ManosQuietas />
          <div className="bm-fijo">
            <h1 id="bm-titulo" className="bm-h1">
              <span>{t.h1[0]}</span>
              <span>{t.h1[1]}</span>
            </h1>
            <div className="bm-hero-pie">
              <p>{t.bajada}</p>
              <a className="bm-btn" href={waHola(idioma)} target="_blank" rel="noopener noreferrer">
                {t.boton}
              </a>
            </div>
          </div>
        </section>

        <Lapiz titulo={t.lapiz} pasos={TRAZO} />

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
                    <a className="bm-enlace" {...enlaceA(a.enlace.href, idioma)}>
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
              {t.crm}
            </h2>
            <p>{t.crmBajada}</p>
          </div>
          <Pregunta idioma={idioma} respuestas={respuestas} primera={crm.box.question} probar={{ texto: t.crmProbar, href: "/agente-whatsapp#tu-demo" }} />
          <ul className="bm-pregunta-notas">
            {crm.points.map((p) => (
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
            {t.webs}
          </h2>
          <p>{t.websBajada}</p>
        </div>
        <Abanico cartas={EXPERIENCIAS} llega={t.llega} negocio={t.negocio} />
        <p className="bm-webs-mas">
          <Link className="bm-enlace" href={ruta("historias", idioma)}>
            {t.historias}
          </Link>
        </p>
      </section>

      <section id="ia" className="bm-ia" data-claro aria-labelledby="bm-ia-t">
        <div className="bm-ancho">
          <div className="bm-cabeza">
            <h2 id="bm-ia-t" className="bm-h2">
              {t.ia}
            </h2>
            <p>{t.iaBajada}</p>
          </div>
          <div className="bm-ia-dos">
            <DosLectores texto={llms} idioma={idioma} />
            <TeConocen idioma={idioma} />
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
            {t.servicios}
          </h2>
          <p className="bm-serv-fde">
            {t.fde}{" "}
            <Link className="bm-enlace" href={ruta("comoTrabajo", idioma)}>
              {t.como}
            </Link>
          </p>
          <ul>
            {SERVICIOS.map((s) => (
              <li key={s.id}>
                <a {...enlaceA(s.href, idioma)}>
                  <span className="bm-serv-nombre">{s.nombre}</span>
                  <span className="bm-serv-det">{s.detalle}</span>
                  <span className="bm-serv-precio">{s.precio}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="bm-fina">{t.fina}</p>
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
              <a className="bm-enlace" {...enlaceA(HECHO_ASI.enlace.href, idioma)}>
                {HECHO_ASI.enlace.texto}
              </a>
            </p>
            <div className="bm-ias">
              <p>{t.dudas}</p>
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
            {faqs.map((p) => (
              <details key={p.q}>
                <summary>{p.q}</summary>
                <p>{p.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Marco>
  );
}
