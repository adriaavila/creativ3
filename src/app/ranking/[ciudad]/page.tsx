import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/pen/site/SiteShell";
import { duracion, podioPublico, registroDesde, resumen } from "@/lib/ranking";
import { CIUDADES, ciudad } from "@/lib/ranking-data";
import "@/components/ranking/ranking.css";

// /ranking/<ciudad>: «¿Cuánto tarda tu negocio en responder?». Solo muestra lo
// medido, con su fecha y su método. Con nombre salen solo los rápidos que
// aceptaron salir; el resto va en la cifra general, sin nombres.

export const dynamicParams = false;

export function generateStaticParams() {
  return CIUDADES.map((c) => ({ ciudad: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ranking/[ciudad]">): Promise<Metadata> {
  const c = ciudad((await params).ciudad);
  if (!c) return {};
  return {
    title: { absolute: `¿Cuánto tardan los negocios de ${c.nombre} en responder un WhatsApp? · allok` },
    description: `Medimos a mano cuánto tardan clínicas, salones y academias de ${c.nombre} en contestar un WhatsApp, de día, de noche y en fin de semana.`,
    alternates: { canonical: `/ranking/${c.slug}` },
    // Sin publicar no se indexa: la página existe para revisarla antes.
    robots: c.publicado ? undefined : { index: false, follow: false },
  };
}

export default async function Page({ params }: PageProps<"/ranking/[ciudad]">) {
  const c = ciudad((await params).ciudad);
  if (!c) notFound();
  const r = resumen(c);
  const podio = podioPublico(c);
  const publicado = Boolean(c.publicado) && r.intentos > 0;

  return (
    <SiteShell>
      <section className="pen-hero is-product is-answer rk" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <p className="pen-label">Ranking de respuesta · {c.nombre}</p>
        <h1 id="pen-title" className="pen-display" data-pen="start">
          ¿Cuánto tarda tu negocio en <em>responder?</em>
        </h1>
        <div className="pen-answer">
          {publicado ? (
            <>
              <p className="pen-answer-price">
                <span data-pen="underline">{duracion(r.medianaMin)}</span>
              </p>
              <p className="pen-answer-note">
                {Number.isFinite(r.medianaMin)
                  ? `Es lo que tarda en contestar, en la mitad de los casos, un negocio de ${c.nombre}.`
                  : `Al menos la mitad de los mensajes a negocios de ${c.nombre} no tuvo respuesta.`}{" "}
                Mensajes enviados: {r.intentos}. Negocios medidos: {r.negocios}. Sin respuesta en 48 horas: {r.sinRespuesta}. Medido{" "}
                {c.periodo}.
              </p>
            </>
          ) : (
            <p className="pen-answer-note">
              Estamos midiendo. Una persona le escribe por WhatsApp a clínicas, salones y academias de {c.nombre}, de día, de noche y en
              fin de semana, y anota cuánto tardan en contestar. Los resultados salen aquí, con la fecha.
            </p>
          )}
          <div className="pen-cta-row">
            <Link className="pen-btn is-big" href="/mide-tu-negocio">
              Mide tu negocio gratis
            </Link>
          </div>
        </div>
      </section>

      {publicado && (
        <section className="pen-section" aria-labelledby="pen-podio-title">
          <header className="pen-head">
            <p className="pen-label">Los más rápidos</p>
            <h2 id="pen-podio-title" className="pen-h2">
              Los que contestan <em>a tiempo.</em>
            </h2>
          </header>
          {podio.length ? (
            <dl className="pen-ledger">
              {podio.map((p) => (
                <div key={p.negocio.codigo}>
                  <dt>
                    {p.puesto}. {p.negocio.nombre}
                  </dt>
                  <dd className="pen-ledger-note">
                    {p.negocio.rubro} · respuesta típica: {duracion(p.minutos)}
                  </dd>
                  <dd className="pen-ledger-price">{p.nota}/100</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="pen-answer-note">Ningún negocio del top aceptó salir con su nombre todavía.</p>
          )}
        </section>
      )}

      {publicado && (
        <section className="pen-section" aria-labelledby="pen-cifras-title">
          <header className="pen-head">
            <p className="pen-label">La ciudad completa</p>
            <h2 id="pen-cifras-title" className="pen-h2">
              Lo que pasa cuando nadie <em>contesta.</em>
            </h2>
          </header>
          <dl className="pen-ledger">
            <div>
              <dt>Contestaron en menos de 5 minutos</dt>
              <dd className="pen-ledger-note">de {r.intentos} mensajes</dd>
              <dd className="pen-ledger-price">{r.menosDe5Min}</dd>
            </div>
            <div>
              <dt>Escritos de noche o en fin de semana</dt>
              <dd className="pen-ledger-note">contestados antes de 2 horas: {r.fueraDeHorarioRapido}</dd>
              <dd className="pen-ledger-price">{r.fueraDeHorario}</dd>
            </div>
            <div>
              <dt>Sin respuesta en 48 horas</dt>
              <dd className="pen-ledger-note">un cliente que ya se fue con otro</dd>
              <dd className="pen-ledger-price">{r.sinRespuesta}</dd>
            </div>
          </dl>
        </section>
      )}

      <section className="pen-section" id="metodo" aria-labelledby="pen-metodo-title">
        <header className="pen-head">
          <p className="pen-label">Cómo medimos</p>
          <h2 id="pen-metodo-title" className="pen-h2">
            A mano, uno por <em>uno.</em>
          </h2>
        </header>
        <dl className="pen-faq">
          <div>
            <dt>¿Quién escribe?</dt>
            <dd>
              Una persona, desde un número normal, con una pregunta real y corta: si hay cita esta semana y cuánto cuesta. Nada
              automático. Al terminar, le contamos a cada negocio en el mismo chat que era una medición y le damos su nota.
            </dd>
          </div>
          <div>
            <dt>¿Qué cuenta como respuesta?</dt>
            <dd>
              La primera respuesta escrita por alguien. El mensaje automático de «gracias por escribir» no cuenta. Sin respuesta
              en 48 horas, cuenta como sin respuesta.
            </dd>
          </div>
          <div>
            <dt>¿Cómo se calcula la nota?</dt>
            <dd>
              De 0 a 100: rapidez de la primera respuesta (60), si contestó lo que se preguntó (25) y si contestó antes de 2 horas
              (15).
            </dd>
          </div>
          <div>
            <dt>¿Por qué no salen todos los negocios?</dt>
            <dd>Con nombre salen solo los más rápidos que aceptaron salir. El resto suma a la cifra de la ciudad, sin nombres.</dd>
          </div>
        </dl>
      </section>

      <section className="pen-end" aria-labelledby="pen-end-title">
        <p className="pen-label">Para tu negocio</p>
        <h2 id="pen-end-title" className="pen-h2 is-big">
          Que te escriban a las 11 de la noche y conteste <em>alguien.</em>
        </h2>
        <a className="pen-btn is-big" data-pen="loop" href={registroDesde("ranking")}>
          Prueba allok 7 días gratis
        </a>
      </section>
    </SiteShell>
  );
}
