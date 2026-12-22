import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WordmarkSvg } from "@/components/ak/Brand";
import { Foot } from "@/components/agencia-web/parts";
import Abanico from "@/components/buenas-manos/Abanico";
import Manos3D from "@/components/buenas-manos/Manos3D";
import { penFonts } from "@/components/pen/fonts";
import { WA_HOLA } from "@/lib/agencia-web";
import { APPS, CONFIANZA, ESPALDA, SERVICIOS, STICKER, WA_FINAL, WEBS } from "@/lib/buenas-manos";
import "@/components/buenas-manos/buenas-manos.css";

// Variante 3D de la portada (22 de diciembre de 2026), para comparar con la mezcla de `/`. No se indexa.
export const metadata: Metadata = {
  title: { absolute: "Tu negocio, en buenas manos · allok" },
  description: "Apps, webs y agentes de IA hechos por Adrián.",
  robots: { index: false, follow: false },
};

const LUCES = APPS.map((a) => ({ pantalla: a.pantalla, color: a.color }));

export default function BuenasManos() {
  return (
    <div className={`pen bm ${penFonts}`} lang="es">
      <header className="bm-top">
        <Link className="bm-marca" href="/" aria-label="allok, inicio">
          <WordmarkSvg />
        </Link>
        <nav aria-label="Principal">
          <a href="#apps">Apps</a>
          <a href="#webs">Webs</a>
          <a href="#servicios">Servicios</a>
          <a href="#confianza">Confianza</a>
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
            <Image className="bm-quieta bm-ancha" src="/hero/3d/quieta-ancha.webp" alt="" width={1920} height={1147} sizes="100vw" />
            <Image className="bm-quieta bm-alta" src="/hero/3d/quieta-alta.webp" alt="" width={780} height={1560} sizes="100vw" />
            <div className="bm-fijo">
              <h1 id="bm-titulo" className="bm-h1">
                <span>Tu negocio,</span> <span>en buenas manos.</span>
              </h1>
              <p className="bm-hero-sub">Hago las apps, las webs y los agentes de IA que tu negocio usa todos los días.</p>
              <div className="bm-hero-cta">
                <a className="bm-btn" href={WA_HOLA} target="_blank" rel="noopener noreferrer">
                  Cuéntame tu negocio
                </a>
                <a className="bm-enlace" href="#servicios">
                  Servicios y precios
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
            <div className="bm-sticker">
              <p>
                {STICKER.texto.split(" ").map((p) => (
                  <span key={p}>{p} </span>
                ))}
              </p>
            </div>
            <div>
              <h2 id="bm-conf-t" className="bm-h2">
                {STICKER.titulo}
              </h2>
              <p className="bm-conf-cuerpo">{STICKER.cuerpo}</p>
              <p className="bm-fina">{STICKER.nota}</p>
            </div>
            <dl>
              {CONFIANZA.map((c) => (
                <div key={c.titulo}>
                  <dt>{c.titulo}</dt>
                  <dd>{c.cuerpo}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bm-final" aria-labelledby="bm-final-t">
          <h2 id="bm-final-t">Déjalo en buenas manos.</h2>
          <a className="bm-btn" href={WA_FINAL} target="_blank" rel="noopener noreferrer">
            Cuéntame tu negocio
          </a>
        </section>
      </main>
      <Foot />
    </div>
  );
}
