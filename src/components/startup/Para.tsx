import { Rise } from "@/components/ak/Brand";

// Para quién, en el orden del plan de Adrián del 16 de diciembre (50/30/20 de su tiempo).
const PARA: { titulo: string; texto: string }[] = [
  {
    titulo: "AI startups selling in Spanish.",
    texto:
      "Your product works; your Spanish-speaking customers need someone to put it into their operation. I deploy it with them, wire it into WhatsApp and their systems, and tell you what to fix.",
  },
  {
    titulo: "Service businesses that answer in two languages.",
    texto:
      "Clinics, contractors, law offices. Every call and WhatsApp gets an answer in English or Spanish, and every missed call gets a call back with the appointment booked.",
  },
  {
    titulo: "Businesses in Latin America that sell on WhatsApp.",
    texto: "Leads answered in under a minute, visits booked, payment reminders sent from your own number, and one place to see it all.",
  },
];

/** Para quién es allok, en Cloud, con la lista de principios del sistema. */
export default function Para() {
  return (
    <section id="para" aria-labelledby="para-titulo" className="section section-stack" data-theme="cloud" data-stagger>
      <div className="section-title">
        <p className="label" data-reveal="fade">
          Who it&apos;s for
        </p>
        <h2 id="para-titulo" className="headline" data-reveal="rise">
          <Rise>A bot answers.</Rise>
          <Rise line={1}>An engineer connects it to your money.</Rise>
        </h2>
      </div>
      <div>
        <ol className="principles" data-reading data-stagger>
          {PARA.map((p) => (
            <li key={p.titulo} data-reveal="row">
              <b>{p.titulo}</b>
              <span>{p.texto}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
