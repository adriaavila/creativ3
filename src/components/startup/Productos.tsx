import Link from "next/link";
import { Rise } from "@/components/ak/Brand";

type Producto = {
  nombre: string;
  que: string;
  texto: string;
  estado: "In use" | "Evolving" | "Building";
  enlace?: { texto: string; href: string; fuera?: boolean };
};

// Los productos de allok según Adrián (15 de diciembre de 2026): allok CRM con su agente y Cobra, reiprop y
// frontia.app. Vocero es la voz. Cobra no tiene página propia todavía, así que va sin enlace.
// Antes de publicar: que Adrián confirme el estado de cada uno y si Frontia va aquí (es con socios).
const PRODUCTOS: Producto[] = [
  {
    nombre: "allok agent",
    que: "WhatsApp sales and support",
    texto: "Learns your prices and how you answer from your own chats, replies, books and logs every sale in allok CRM.",
    estado: "In use",
    enlace: { texto: "See the agent", href: "/agente" },
  },
  {
    nombre: "Cobra",
    que: "Payment reminders",
    texto: "Sends each reminder from your own WhatsApp, understands “I already paid”, and shows the money that came back.",
    estado: "Building",
  },
  {
    nombre: "Vocero",
    que: "Voice and a custom operation",
    texto: "The agent on the phone and on WhatsApp, shaped around how your team already works.",
    estado: "Evolving",
    enlace: { texto: "See Vocero", href: "/vocero" },
  },
  {
    nombre: "reiprop",
    que: "Buildings and real estate",
    texto: "Fees per unit, bills read from a photo and the monthly close, plus a WhatsApp CRM for real estate teams.",
    estado: "Evolving",
    enlace: { texto: "Open reiprop.tech", href: "https://reiprop.tech", fuera: true },
  },
  {
    nombre: "Frontia",
    que: "Built with partners",
    texto: "A product built with a small team; the landing is mine.",
    estado: "Building",
    enlace: { texto: "Open frontia.app", href: "https://frontia.app", fuera: true },
  },
];

/** Lo que allok vende, en Ink: cada producto con su estado y su página. */
export default function Productos() {
  return (
    <section id="productos" aria-labelledby="productos-titulo" className="section section-stack" data-theme="ink" data-stagger>
      <div className="section-title">
        <p className="label" data-reveal="fade">
          Products
        </p>
        <h2 id="productos-titulo" className="headline" data-reveal="rise">
          <Rise>Every deploy starts</Rise>
          <Rise line={1}>from working code.</Rise>
        </h2>
      </div>
      <div>
        <ol className="principles" data-reading data-stagger>
          {PRODUCTOS.map((p) => (
            <li key={p.nombre} data-reveal="row">
              <b>
                {p.nombre} · {p.que}
              </b>
              <span>
                {p.texto} <em>{p.estado}.</em>
                {p.enlace ? (
                  <>
                    {" "}
                    {p.enlace.fuera ? (
                      <a className="btn btn-link" href={p.enlace.href} target="_blank" rel="noopener noreferrer">
                        {p.enlace.texto} <span className="arw arw-r" aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <Link className="btn btn-link" href={p.enlace.href}>
                        {p.enlace.texto} <span className="arw arw-r" aria-hidden="true">→</span>
                      </Link>
                    )}
                  </>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
