/**
 * «Pregúntale a tu CRM»: la sección que muestra el «Pregúntale a allok» de
 * Inicio en el CRM (allok-crm: server/agencia/centro-ask.ts y
 * components/agencia/centro/ask-box.tsx). Vive aparte para que la usen la
 * página de producto y la portada (Adrián, 22 de diciembre de 2026: «la sesión
 * de pregunta a su CRM esto me resulta interesante»).
 *
 * Solo promete lo que el CRM hace hoy: contesta con un resumen de ESA
 * organización (cifras de hoy y de 7 días, quién espera por una persona y por
 * qué, la ventana de 24 h, el embudo y las últimas decisiones del agente); las
 * tres preguntas sugeridas se contestan sin el modelo y no gastan cupo; el
 * resto, 20 al día. La conversación del ejemplo es inventada y lo dice.
 */

export type PreguntaCrmLocale = "es" | "en";

export type PreguntaCrmCopy = {
  label: string;
  title: [string, string, string];
  sub: string;
  example: string;
  box: {
    title: string;
    placeholder: string;
    chips: [string, string, string];
    /** Una de las tres sugeridas: por eso «no gasta tu cupo». */
    question: string;
    answer: string[];
    meta: string;
  };
  points: { title: string; body: string }[];
};

/** Las preguntas al día que el CRM contesta con el modelo (ASK_DAILY_LIMIT). */
export const ASK_DAILY_LIMIT = 20;

export const PREGUNTA_CRM: Record<PreguntaCrmLocale, PreguntaCrmCopy> = {
  es: {
    label: "Pregúntale a tu CRM",
    title: ["Tu CRM te contesta ", "como un socio que lo vio todo", "."],
    sub: "En Inicio le escribes una pregunta normal y allok te contesta con los datos de tu negocio: conversaciones, citas, embudo y lo que decidió el agente. Sin reportes ni filtros.",
    example: "Ejemplo",
    box: {
      title: "Pregúntale a allok",
      placeholder: "Pregunta por tu día o tus leads",
      chips: ["¿Qué hago hoy?", "¿Qué leads están en riesgo?", "¿Cómo va la semana?"],
      question: "¿Qué leads están en riesgo?",
      answer: [
        "Tres personas esperan que les contestes tú:",
        "Marco quiere turno el sábado y pagar en cuotas. El agente te lo pasó hace 2 h.",
        "A Laura se le cierra la ventana de 24 h de WhatsApp hoy a las 19:40.",
        "Ana escribió fuera del horario del agente hace 6 h y sigue esperando.",
      ],
      meta: "Pregunta sugerida: no gasta tu cupo del día",
    },
    points: [
      { title: "Con tus datos, no con internet", body: "Mira tus chats, tus citas, tu embudo y las decisiones del agente. Nada de otros negocios." },
      { title: "Te dice por dónde arrancar", body: "Quién te necesita, a quién se le cierra la ventana de WhatsApp y quién lleva horas esperando." },
      {
        title: "Sin gastar tu cupo en lo de siempre",
        body: `Las tres preguntas sugeridas se contestan al instante. Para el resto tienes ${ASK_DAILY_LIMIT} al día.`,
      },
    ],
  },
  en: {
    label: "Ask your CRM",
    title: ["Your CRM answers you ", "like a colleague who saw it all", "."],
    sub: "On the Home screen you type a plain question and allok answers with your business's data: conversations, appointments, pipeline and what the agent decided. No reports, no filters.",
    example: "Example",
    box: {
      title: "Ask allok",
      placeholder: "Ask about your day or your leads",
      chips: ["What should I do today?", "Which leads are at risk?", "How's the week going?"],
      question: "Which leads are at risk?",
      answer: [
        "Three people are waiting for you to reply:",
        "Marco wants a Saturday slot and to pay in installments. The agent handed him to you 2 h ago.",
        "Laura's 24 h WhatsApp window closes today at 7:40 pm.",
        "Ana wrote outside the agent's hours 6 h ago and is still waiting.",
      ],
      meta: "Suggested question: doesn't use your daily quota",
    },
    points: [
      { title: "Your data, not the internet", body: "It looks at your chats, your appointments, your pipeline and the agent's decisions. Never other businesses." },
      { title: "Tells you where to start", body: "Who needs you, whose WhatsApp window is closing and who has been waiting for hours." },
      {
        title: "No quota spent on the usual",
        body: `The three suggested questions are answered instantly. For anything else you get ${ASK_DAILY_LIMIT} a day.`,
      },
    ],
  },
};
