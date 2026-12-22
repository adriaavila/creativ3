import type { EnDos, Pagina } from "./idioma";

/**
 * El cuaderno: lo que dejó cada trabajo, en notas cortas y en los dos idiomas. Junta las ideas de /pen y
 * los textos de /writing. Cada nota tiene la gramática del lápiz: lo que se suele creer, tachado, y lo que
 * se aprendió, subrayado. La dirección de una nota no se cambia una vez compartida.
 *
 * Regla: cada nota se apoya en algo que se puede ver en este sitio. Ni cifras ni anécdotas inventadas.
 */
export type Nota = {
  slug: EnDos<string>;
  cree: EnDos<string>;
  titulo: EnDos<string>;
  cuerpo: EnDos<readonly string[]>;
  /** De dónde sale, con su página en el sitio. */
  sale?: { texto: EnDos<string>; pagina: Pagina; slug?: string };
};

export const NOTAS: readonly Nota[] = [
  {
    slug: { es: "la-frase-primero", en: "start-with-the-sentence" },
    cree: { es: "Empieza por la lista de funciones.", en: "Start with the list of features." },
    titulo: { es: "Empiezo por la frase que el dueño está cansado de decir.", en: "I start with the sentence the owner is tired of saying." },
    cuerpo: {
      es: [
        "«Todos los compradores me preguntan lo mismo por WhatsApp.» «Me paso el mes persiguiendo a los vecinos por la cuota.» Nadie dice «necesito una plataforma». Dicen lo que los tiene agotados.",
        "Esa frase va arriba de la página antes de construir nada. Si al final no la puedo tachar, construí lo que no era, por muy bien que se vea.",
      ],
      en: [
        "“Every buyer asks me the same things on WhatsApp.” “I spend the month chasing neighbors for their fee.” Nobody says “I need a platform”. They say the thing that wears them out.",
        "So that sentence goes at the top of the page before anything gets built. If I can’t cross it out at the end, I built the wrong thing, however good it looks.",
      ],
    },
    sale: { texto: { es: "Así empieza cada historia", en: "It’s how every story begins" }, pagina: "historias" },
  },
  {
    slug: { es: "la-ia-propone", en: "the-ai-proposes" },
    cree: { es: "Que la IA se encargue.", en: "Let the AI handle it." },
    titulo: { es: "La IA propone. Una persona da el visto bueno.", en: "The AI proposes. A person says ok." },
    cuerpo: {
      es: [
        "En Rei, el modelo lee la foto o el PDF de cada factura y propone el registro. Leer facturas es la parte lenta y aburrida, y una máquina la hace bien.",
        "Pero nada entra al cierre del mes sin el visto bueno del administrador. La decisión es lo que vale la pena cuidar, así que se queda con quien responde por ella.",
      ],
      en: [
        "In Rei, the model reads the photo or the PDF of each bill and proposes the entry. Reading bills is the slow, boring part, and a machine is good at it.",
        "But nothing goes into the month’s close without the manager’s ok. The decision is the part worth protecting, so it stays with the person who answers for it.",
      ],
    },
    sale: { texto: { es: "De la historia de Rei", en: "From Rei’s story" }, pagina: "historias", slug: "rei" },
  },
  {
    slug: { es: "una-mala-tarde", en: "survive-a-bad-afternoon" },
    cree: { es: "Funciona, mientras haya internet.", en: "It works, as long as the wifi does." },
    titulo: { es: "El software tiene que aguantar una mala tarde.", en: "Software should survive a bad afternoon." },
    cuerpo: {
      es: [
        "Una tienda no cierra porque se cayó internet. La gente sigue en la fila y alguien tiene que cobrar.",
        "Por eso, antes de dibujar el camino feliz, pregunto qué pasa cuando se corta: qué tiene que seguir andando, qué puede esperar y cómo se pone al día solo. Prefiero diseñar para la tarde en que todo sale mal que para la demo en la que todo sale bien.",
      ],
      en: [
        "A shop doesn’t close because the internet dropped. People are still in line and someone has to charge them.",
        "So before I draw the happy path, I ask what happens when the connection goes: what has to keep working, what can wait, and how it catches up on its own. I’d rather design for the afternoon when everything goes wrong than for the demo where nothing does.",
      ],
    },
  },
  {
    slug: { es: "cifras-que-puedo-probar", en: "numbers-i-can-prove" },
    cree: { es: "Las ventas subieron 300%.", en: "Sales went up 300%." },
    titulo: { es: "Una cifra que no puedo probar es una cifra que no escribo.", en: "A number I can’t prove is a number I don’t write." },
    cuerpo: {
      es: [
        "En este sitio no hay porcentajes gigantes. Prefiero no ponerle al negocio de otra persona un número que no puedo respaldar.",
        "Lo que hay son pantallas de cosas que están funcionando, y enlaces para que las abras. Esa es la prueba que puedo sostener.",
      ],
      en: [
        "You won’t find big percentages on this site. I’d rather not put a figure on someone else’s business that I can’t back up.",
        "What you’ll find instead are screenshots of things that are running, and links so you can open them yourself. That’s the proof I can stand behind.",
      ],
    },
    sale: { texto: { es: "Abre las historias y compruébalo", en: "Open the stories and check" }, pagina: "historias" },
  },
  {
    slug: { es: "la-pantalla-es-el-relevo", en: "the-interface-is-the-handoff" },
    cree: { es: "El pedido termina cuando se envía el formulario.", en: "The order ends when the form is sent." },
    titulo: { es: "La pantalla es el relevo.", en: "The interface is the handoff." },
    cuerpo: {
      es: [
        "La ingeniería industrial deja una buena costumbre: seguir el trabajo. Un pedido no termina cuando alguien envía un formulario. Pasa por personas, lugares y decisiones, y la pantalla tiene que llevar lo suficiente para que la siguiente persona actúe.",
        "Soapy junta la recepción, los estados del pedido, las rutas, los avisos y la entrega en un solo recorrido. No son funciones sueltas. Son distintas miradas de una misma promesa: el pedido va a llegar.",
        "Eso cambia lo que merece un lugar en la pantalla. Importa el estado de ahora, y también lo que sigue. Un tablero ordenado sirve si quien lo mira puede decidir sin reconstruir la historia desde un chat.",
        "En Mística pasa lo mismo: la asistencia y los pagos de una alumna son parte del mismo cuadro. Separarlos haría más simple el menú y más difícil el trabajo.",
        "Mi primera pregunta es práctica: ¿qué necesita saber la siguiente persona? La respuesta suele ser mejor encargo que una lista de componentes.",
      ],
      en: [
        "Industrial engineering gives you a useful habit: follow the work. An order does not end when someone submits a form. It moves through people, places and decisions. The interface has to carry enough context for the next person to act.",
        "Soapy brings reception, order states, routes, notifications and delivery into the same service flow. Those are not independent features. They are different views of a single promise to the customer: the order will make it through the process.",
        "That changes what deserves space on a screen. The current state matters. So does what happens next. A tidy dashboard is only useful if the person looking at it can make the next decision without reconstructing the story from a chat.",
        "The same pattern appears in Mística: a student’s attendance and payment history belong to the same operating picture. Separating them might make the navigation look simpler, while making the actual work harder.",
        "My starting question is practical: what does the next person need to know? The answer is usually a better brief for an interface than a list of components.",
      ],
    },
    sale: { texto: { es: "De la historia de Soapy", en: "From Soapy’s story" }, pagina: "historias", slug: "soapy" },
  },
  {
    slug: { es: "contestar-no-es-resolver", en: "a-reply-is-not-an-outcome" },
    cree: { es: "El bot contestó, así que funcionó.", en: "The bot replied, so it worked." },
    titulo: { es: "Contestar no es resolver.", en: "A reply is not an outcome." },
    cuerpo: {
      es: [
        "Quien pide una cita no necesita un párrafo convincente sobre la disponibilidad. Necesita una hora que exista y una reserva que siga ahí cuando termina la conversación.",
        "Un agente conectado a un CRM reparte bien el trabajo: la conversación interpreta el pedido, y el sistema es dueño de los contactos, el calendario y los mensajes. El modelo no puede inventar lo que hay debajo.",
        "La reserva valida la hora en el servidor. El agente puede calificar a un cliente, ofrecer horarios y pedir la reserva. Cuando algo se sale de lo que sabe, se lo pasa a una persona.",
        "Probar lo que sale mal es parte del producto: la hora que ya no está, el mensaje repetido, la interrupción, la persona que pide hablar con alguien.",
        "La medida que sirve es la acción terminada, con un resultado que se puede seguir. Una buena conversación ayuda a llegar; no la reemplaza.",
      ],
      en: [
        "A customer asking for an appointment does not need a convincing paragraph about availability. They need a time that actually exists and a booking that survives the conversation.",
        "A scheduling agent connected to a CRM has a useful split: the conversation can interpret the request, while the system owns the contacts, calendar and outgoing messages. The model does not get to invent the underlying state.",
        "The booking path validates the proposed slot on the server. The agent can qualify a lead, offer available times and request a reservation. When the request falls outside approved knowledge, it has a route to a human.",
        "Testing the unhappy paths is part of the product: unavailable slots, repeated messages, interruptions and a direct request for a person.",
        "The useful unit of progress is the completed action with a traceable result. Good conversation helps a person get there; it cannot substitute for it.",
      ],
    },
    sale: { texto: { es: "Del agente que está en Productos", en: "From the agent in Products" }, pagina: "productos" },
  },
  {
    slug: { es: "sobre-los-hombros", en: "build-on-the-shoulders" },
    cree: { es: "Si no lo hiciste desde cero, no es tuyo.", en: "If you didn’t start from zero, it isn’t yours." },
    titulo: { es: "Construir sobre los hombros de otros.", en: "Build on the shoulders." },
    cuerpo: {
      es: [
        "El CRM con el que trabajo empieza en el buen trabajo de otra persona. Kevin Belier creó Vocero, el CRM de código abierto. Lo mío es una adaptación para otro oficio: configurar, comprobar y entregarle una instalación a un cliente.",
        "Ese oficio hace otras preguntas. ¿Qué falta para poder encender el agente? ¿Se puede limitar una prueba a unos números? ¿El calendario muestra los compromisos que ya existen?",
        "La adaptación suma comprobaciones, altas, controles de prueba y calendario. Viven cerca del producto porque quien recibe la instalación también necesita ver cómo está.",
        "Decirlo con todas las letras es honesto y además sirve: le da crédito al proyecto original y le cuenta a quien venga después qué decisiones son de cada capa.",
        "Usar código abierto no ahorra entender. Obliga a entender bien el límite: conservar lo que funciona, cambiar lo que el nuevo oficio pide y dejar camino para la próxima actualización.",
      ],
      en: [
        "The CRM I work with starts with someone else’s good work. Kevin Belier created Vocero, the open-source CRM. My contribution is an adaptation for a different job: configuring, verifying and handing an installation to a client.",
        "That job exposes different questions. What is still missing before the agent can be enabled? Can we limit a pilot to test numbers? Does the calendar reflect commitments that already exist?",
        "The adaptation adds readiness checks, provisioning, pilot controls and calendar integration. They belong close to the product because the person receiving the installation needs to see its state, too.",
        "Keeping that contribution explicit is both honest and useful. It gives the original project credit and tells a future maintainer which decisions belong to each layer.",
        "Building on open source is not a shortcut around understanding. It is a reason to understand the boundary carefully: preserve what works, change what the new job requires, and leave a path for the next upstream update.",
      ],
    },
  },
];

export const buscaNota = (slug: string, idioma: "es" | "en") => NOTAS.find((n) => n.slug[idioma] === slug);
