import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/pen/site/SiteShell";
import ShareNota from "@/components/ranking/ShareNota";
import { CODIGO_RE, duracion, insignia, medianaPublica, minutosTipicos, notaNegocio, registroDesde, tabla } from "@/lib/ranking";
import { buscarNota } from "@/lib/ranking-data";
import "@/components/ranking/ranking.css";

// /nota/<código>: la nota privada de un negocio. El código es largo y al azar,
// solo lo tiene el negocio; la página nunca se indexa.

export const metadata: Metadata = {
  title: { absolute: "Tu nota de respuesta por WhatsApp · allok" },
  robots: { index: false, follow: false },
};

export default async function Page({ params }: PageProps<"/nota/[codigo]">) {
  const codigo = (await params).codigo;
  const hit = CODIGO_RE.test(codigo) ? buscarNota(codigo) : undefined;
  if (!hit) notFound();
  const { ciudad, negocio } = hit;
  const nota = notaNegocio(negocio);
  const min = minutosTipicos(negocio);
  const mediana = medianaPublica(ciudad);
  // El puesto y la comparación salen solo con la ciudad publicada: antes, la muestra está a medias.
  const puesto = ciudad.publicado ? tabla(ciudad).find((p) => p.negocio.codigo === negocio.codigo)?.puesto : undefined;
  const badge = insignia(negocio);

  return (
    <SiteShell>
      <section className="pen-hero is-product is-answer rk" data-pen-pad data-pen-column aria-labelledby="pen-title">
        <p className="pen-label">
          {negocio.nombre} · {ciudad.nombre}
        </p>
        <h1 id="pen-title" className="pen-display" data-pen="start">
          Tu nota: <em>{nota}/100</em>
        </h1>
        <div className="pen-answer">
          <p className="pen-answer-price">
            <span data-pen="underline">{duracion(min)}</span>
          </p>
          <p className="pen-answer-note">
            {min === null
              ? "Ninguno de nuestros mensajes tuvo respuesta en 48 horas."
              : Number.isFinite(min)
                ? "Es lo que tardaste en contestar, en la mitad de los mensajes."
                : "Al menos la mitad de nuestros mensajes no tuvo respuesta."}
            {mediana !== null && ` En ${ciudad.nombre}, la mitad de los mensajes tiene respuesta en ${duracion(mediana)} o menos.`}
            {puesto && ` Quedaste en el puesto ${puesto} de ${ciudad.negocios.length}.`}
          </p>
          {badge && <ShareNota insignia={badge} negocio={negocio.nombre} ciudad={ciudad.nombre} slug={ciudad.slug} />}
        </div>
      </section>

      <section className="pen-section" aria-labelledby="pen-detalle-title">
        <header className="pen-head">
          <p className="pen-label">Mensaje por mensaje</p>
          <h2 id="pen-detalle-title" className="pen-h2">
            Cuándo te <em>escribimos.</em>
          </h2>
        </header>
        <dl className="pen-ledger">
          {negocio.intentos.map((i) => (
            <div key={i.enviado}>
              <dt>{i.franja === "laboral" ? "En horario" : i.franja === "noche" ? "De noche" : "En fin de semana"}</dt>
              <dd className="pen-ledger-note">
                {new Date(i.enviado).toLocaleString("es", { dateStyle: "medium", timeStyle: "short", timeZone: ciudad.zona })}
                {i.respondio && !i.contestoLaPregunta ? " · no contestó lo que se preguntó" : ""}
              </dd>
              <dd className="pen-ledger-price">{duracion(minutosTipicos({ ...negocio, intentos: [i] }))}</dd>
            </div>
          ))}
        </dl>
        <p className="pen-fine">
          Medido {ciudad.periodo ?? "a mano"}. Cómo se calcula la nota: <a href={`/ranking/${ciudad.slug}#metodo`}>el método</a>.
        </p>
      </section>

      <section className="pen-end" aria-labelledby="pen-end-title">
        <p className="pen-label">Siempre en menos de un minuto</p>
        <h2 id="pen-end-title" className="pen-h2 is-big">
          Un agente que contesta por ti, de día y de <em>noche.</em>
        </h2>
        <a className="pen-btn is-big" data-pen="loop" href={registroDesde("nota")}>
          Prueba allok 7 días gratis
        </a>
      </section>
    </SiteShell>
  );
}
