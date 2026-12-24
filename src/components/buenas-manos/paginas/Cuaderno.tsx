import Link from "next/link";
import { NOTAS } from "@/lib/cuaderno";
import { ruta, type Idioma } from "@/lib/idioma";
import Marco from "../Marco";
import "../cuaderno.css";

const T = {
  es: { h1: "Tacho una idea y subrayo otra.", bajada: "Notas cortas de lo que me deja cada trabajo." },
  en: { h1: "I cross out one idea and underline another.", bajada: "Short notes on what each project teaches me." },
};

export default function Cuaderno({ idioma }: { idioma: Idioma }) {
  const t = T[idioma];
  return (
    <Marco idioma={idioma} pagina="cuaderno" manos>
      <section className="bm-abre" aria-labelledby="cua-t">
        <h1 id="cua-t" className="bm-h1">
          {t.h1}
        </h1>
        <p>{t.bajada}</p>
      </section>
      <ol className="cua-lista" data-claro>
        {NOTAS.map((n) => (
          <li key={n.slug.es}>
            <Link href={ruta("cuaderno", idioma, n.slug)}>
              <s>{n.cree[idioma]}</s>
              <h2>
                <span>{n.titulo[idioma]}</span>
              </h2>
            </Link>
          </li>
        ))}
      </ol>
    </Marco>
  );
}
