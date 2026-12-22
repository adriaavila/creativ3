/**
 * La página de producto de allok (/producto y /en/product), 22 de diciembre de 2026.
 *
 * Adrián: «una página de producto con lo que veníamos trabajando de precios…
 * inspírate bastante en evolutionfoundation.com.br. Es una vara que tenemos
 * que pasar en calidad y demostrar confianza. Hasta los idiomas me gustan».
 *
 * De Evolution se toma la ESTRUCTURA (franja de confianza, capítulos
 * numerados, el dolor, la solución en un bloque, tres pasos, qué trae en
 * pestañas, lo que costaría sin el producto, los planes, preguntas) y el
 * selector de idioma. No se copian sus cifras: allok no tiene una comunidad de
 * 17 mil personas, así que la confianza sale de hechos que son verdad hoy:
 * Tech Provider de Meta con el negocio verificado, el número y la cuenta a
 * nombre del cliente, sin contrato, garantía de 30 días en Completo.
 *
 * Reglas: nada de métricas propias inventadas; las dos cifras de mercado
 * llevan su fuente. Los precios salen de `PLANS` (plans.ts), no se escriben
 * aquí. Lo que se muestra existe en el CRM. Nunca «todo tu equipo»: Completo
 * es hasta 3 personas contando al dueño. El sello de Meta es texto nuestro,
 * nunca su logo ni la palabra «Partner»: Meta no da imagen para un Tech
 * Provider; la única oficial es la de Meta Business Partner, que se gana
 * subiendo a Tech Partner.
 *
 * Ronda 2 (Adrián, 22 de diciembre): sin «configurado gratis»; el menú del
 * sitio pensado para SEO y para cerrar; las manos 3D de fondo en la portada;
 * «Pregúntale a tu CRM» (el «Pregúntale a allok» de Inicio en el CRM); que
 * las IAs reconozcan allok; y el pie con «Suéltalo. Está en buenas manos.».
 * Después, el mismo día: un solo cierre (el «Suéltalo» del pie duplicaba el
 * cierre oscuro, así que se fue) y el botón del cierre dice «Pruébalo».
 */

import { PLANS, type Plan } from "@/lib/plans";
import { SITE_URL } from "@/lib/seo";

export const PRODUCT_LOCALES = ["es", "en"] as const;
export type ProductLocale = (typeof PRODUCT_LOCALES)[number];

export const PRODUCT_PATH: Record<ProductLocale, string> = { es: "/producto", en: "/en/product" };

/** Dos cifras de mercado, las dos del mismo estudio publicado en Harvard Business Review (2011). */
export const HBR_SOURCE = {
  label: "Oldroyd, McElheran y Elkington, «The Short Life of Online Sales Leads», Harvard Business Review, 2011",
  href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
} as const;

export type TabId = "bandeja" | "agente" | "agenda" | "resultados";

type PlanCopy = { kicker: string; line: string; features: string[]; cta: string };

export type NavLink = { label: string; note?: string; href: string };
export type NavMenu = {
  id: "producto" | "soluciones" | "recursos";
  label: string;
  groups: { title: string; links: NavLink[] }[];
  feature: { title: string; body: string; href: string; cta: string };
};
export type TrustIcon = "key" | "undo" | "shield" | "lock";

export type ProductCopy = {
  lang: ProductLocale;
  meta: { title: string; description: string };
  nav: {
    main: string;
    menus: NavMenu[];
    plans: string;
    signIn: string;
    human: string;
    start: string;
    menu: string;
    close: string;
    language: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: [string, string, string];
    sub: string;
    subStrong: string;
    primary: string;
    secondary: string;
    note: string;
    chips: [string, string, string, string];
    chat: { business: string; status: string; inbound: string; reply: string; slot: string; confirm: string; booked: string };
  };
  trust: {
    label: string;
    title: [string, string, string];
    sub: string;
    meta: { kicker: string; title: string; rows: { label: string; value: string }[]; note: string };
    items: { icon: TrustIcon; title: string; body: string }[];
  };
  now: {
    label: string;
    title: [string, string, string];
    sub: string;
    stats: { value: string; body: string }[];
    sourceLabel: string;
  };
  pain: { label: string; title: [string, string, string]; sub: string; cards: { title: string; body: string }[] };
  solution: { label: string; title: [string, string, string]; body: string; pills: string[]; cta: string };
  how: {
    label: string;
    title: [string, string, string];
    sub: string;
    steps: { title: string; body: string }[];
    note: { text: string; link: string };
  };
  inside: {
    label: string;
    title: [string, string, string];
    sub: string;
    example: string;
    tabs: { id: TabId; label: string; title: string; checks: [string, string, string]; note: string }[];
    mock: {
      inbox: string;
      search: string;
      chats: { name: string; text: string; time: string; tag?: string }[];
      thread: { from: "client" | "agent" | "human"; text: string }[];
      handoff: string;
      business: string;
      fields: { label: string; value: string }[];
      fillMe: string;
      tone: string;
      toneValue: string;
      week: string;
      days: string[];
      appts: { day: number; row: number; label: string }[];
      synced: string;
      results: string;
      broughtLabel: string;
      brought: string;
      broughtNote: string;
      stages: { label: string; count: number }[];
      summary: string;
    };
  };
  /** El texto de la sección vive en lib/pregunta-crm.ts; aquí solo su número. */
  ask: { label: string };
  plans: {
    label: string;
    title: [string, string, string];
    sub: string;
    without: { title: string; body: string; rows: { how: string; cost: string }[]; foot: string };
    monthly: string;
    perMonth: string;
    from: string;
    perProject: string;
    yearly: (amount: string) => string;
    featured: string;
    trial: string;
    cancel: string;
    copy: Record<string, PlanCopy>;
    foot: string;
  };
  faq: { label: string; title: [string, string, string]; items: { q: string; a: string }[] };
  ai: { label: string; title: string; body: string; prompt: string };
  close: { title: [string, string, string]; sub: string; primary: string; secondary: string; note: string };
  foot: {
    tagline: string;
    made: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    legal: { label: string; href: string }[];
    rights: string;
  };
  whatsapp: { plan: (name: string) => string; custom: string; agent: string };
  /** El WhatsApp de la esquina y las redes: solo iconos, el nombre queda para quien navega sin ver. */
  social: { label: string; corner: string };
};

const ES: ProductCopy = {
  lang: "es",
  meta: {
    title: "allok · Tu WhatsApp, atendido por un agente de IA",
    description:
      "Un agente de IA contesta tu WhatsApp con lo que de verdad vendes, agenda citas y anota cada venta. Desde US$49 al mes, sin contrato. Tech Provider de Meta.",
  },
  nav: {
    main: "Principal",
    menus: [
      {
        id: "producto",
        label: "Producto",
        groups: [
          {
            title: "Lo que hace",
            links: [
              { label: "El agente de IA", note: "Contesta con tus precios y no inventa", href: "#que-trae" },
              { label: "Aprende de tus chats", note: "Tus respuestas y tu manera de hablar", href: "#como-funciona" },
              { label: "La bandeja del equipo", note: "Todos en el mismo WhatsApp", href: "#que-trae" },
              { label: "Agenda", note: "Horarios libres y tu Google Calendar", href: "#que-trae" },
              { label: "Pregúntale a tu CRM", note: "Qué hacer hoy, en una pregunta", href: "#pregunta" },
            ],
          },
          {
            title: "Se conecta con",
            links: [
              { label: "WhatsApp Business", note: "La API oficial de Meta", href: "#confianza" },
              { label: "Google Calendar", note: "Ve tus eventos y no se cruza", href: "#que-trae" },
              { label: "Tu número de siempre", note: "Sin cambiar de número ni de app", href: "#preguntas" },
            ],
          },
        ],
        feature: {
          title: "Arma tu demo en un minuto",
          body: "Pega la web de tu negocio y escríbele al agente como si fueras cliente. Sin cuenta ni tarjeta.",
          href: "/agente-whatsapp#tu-demo",
          cta: "Armar mi demo",
        },
      },
      {
        id: "soluciones",
        label: "Soluciones",
        groups: [
          {
            title: "Por tipo de negocio",
            links: [
              { label: "Clínicas estéticas", href: "/whatsapp-para/clinicas-esteticas" },
              { label: "Clínicas dentales", href: "/whatsapp-para/clinicas-dentales" },
              { label: "Academias y cursos", href: "/whatsapp-para/academias" },
              { label: "Talleres y servicio técnico", href: "/whatsapp-para/talleres" },
              { label: "Inmobiliarias", href: "/whatsapp-para/inmobiliarias" },
              { label: "Tiendas online", href: "/whatsapp-para/tiendas-online" },
            ],
          },
          {
            title: "Para lo que necesitas",
            links: [
              { label: "Contestar de noche y el fin de semana", href: "#lo-que-pasa" },
              { label: "Agendar citas por WhatsApp", href: "#que-trae" },
              { label: "Un equipo en un solo número", href: "#que-trae" },
              { label: "Vender por WhatsApp con IA", href: "/agente-whatsapp" },
              { label: "Proyectos a medida", note: "Sabes el precio antes de empezar", href: "#planes" },
            ],
          },
        ],
        feature: {
          title: "Casos reales",
          body: "Sistemas que hoy usan negocios de verdad, contados uno por uno.",
          href: "/casos",
          cta: "Ver los casos",
        },
      },
      {
        id: "recursos",
        label: "Recursos",
        groups: [
          {
            title: "Para decidir",
            links: [
              { label: "Precio y calculadora", note: "Cuántos clientes lo pagan", href: "/precio" },
              { label: "allok frente a Kommo", href: "/alternativa-a/kommo" },
              { label: "allok frente a Leadsales", href: "/alternativa-a/leadsales" },
              { label: "allok frente a Wati", href: "/alternativa-a/wati" },
            ],
          },
          {
            title: "Para conocerlo",
            links: [
              { label: "Por qué confiar", note: "Tu número, tu cuenta, tus datos", href: "#confianza" },
              { label: "Preguntas frecuentes", href: "#preguntas" },
              { label: "Pregúntale a tu IA", note: "ChatGPT, Claude o Perplexity", href: "#tu-ia" },
              { label: "allok para IAs", note: "llms.txt", href: "/llms.txt" },
            ],
          },
        ],
        feature: {
          title: "¿Lo comparas con Kommo?",
          body: "Qué cambia y cuánto cuesta cada uno, lado a lado.",
          href: "/alternativa-a/kommo",
          cta: "Ver la comparación",
        },
      },
    ],
    plans: "Planes",
    signIn: "Entrar",
    human: "Habla con un agente",
    start: "Empieza gratis",
    menu: "Menú",
    close: "Cerrar",
    language: "Idioma",
    skip: "Saltar al contenido",
  },
  hero: {
    eyebrow: "Agente de IA para WhatsApp",
    title: ["Vende más contestando ", "primero", ", aunque no estés."],
    sub: "Un agente de IA atiende tu WhatsApp con lo que de verdad vendes, agenda las citas y anota cada venta en una bandeja que comparte tu equipo. ",
    subStrong: "Tu número de siempre, sin cambiar nada.",
    primary: "Ver los planes",
    secondary: "Pruébalo 7 días gratis",
    note: "Sin tarjeta para probar. Sin contrato: cancelas cuando quieras.",
    chips: ["Contesta en segundos", "Cita agendada", "Te avisa al celular", "Pasa a una persona"],
    chat: {
      business: "Tu negocio",
      status: "en línea",
      inbound: "Hola, ¿tienen turno para el jueves en la tarde? ¿Cuánto cuesta?",
      reply: "¡Hola, Laura! La limpieza cuesta US$35 y dura 45 min. El jueves tengo libre a las 16:00 o a las 17:30. ¿Cuál te queda mejor?",
      slot: "17:30 porfa",
      confirm: "Listo, quedaste el jueves a las 17:30. Te escribo un día antes para recordarte. 🙌",
      booked: "Jueves · 17:30 · Laura",
    },
  },
  trust: {
    label: "Por qué confiar en allok",
    title: ["Sobre la API oficial de WhatsApp, ", "y todo a tu nombre", "."],
    sub: "Lo que importa cuando le pasas tu WhatsApp a alguien: que sea oficial, que siga siendo tuyo y que puedas irte cuando quieras.",
    meta: {
      kicker: "Tech Provider de Meta",
      title: "allok conecta tu número por la API oficial de WhatsApp Business.",
      rows: [
        { label: "Registro en Meta", value: "Tech Provider" },
        { label: "Negocio", value: "Verificado por Meta" },
        { label: "Conexión", value: "API oficial (Cloud API)" },
        { label: "Apps no oficiales", value: "Ninguna" },
      ],
      note: "Nada de apps no oficiales ni de mensajes masivos en frío, que es lo que hace que Meta bloquee números.",
    },
    items: [
      { icon: "key", title: "Tu cuenta, a tu nombre", body: "El número y la cuenta de WhatsApp Business son de tu negocio. Si un día te vas, te los llevas." },
      { icon: "undo", title: "Sin contrato", body: "Pagas mes a mes y cancelas tú mismo desde Facturación, sin llamar a nadie." },
      { icon: "shield", title: "30 días de garantía", body: "En Completo, si en 30 días no te sirve, te devuelvo el dinero." },
      { icon: "lock", title: "Tus datos, cifrados", body: "Las credenciales se guardan cifradas y tus chats solo se usan para que tu agente te conteste a ti." },
    ],
  },
  now: {
    label: "01 · Lo que está pasando",
    title: ["Tu cliente ya está esperando. Gana quien ", "contesta primero", "."],
    sub: "Un buen negocio puede perder ventas todos los días sin darse cuenta.",
    stats: [
      { value: "42 h", body: "tardaron en promedio las empresas en contestar a un cliente que les escribió por internet, en un estudio de 2.241 empresas." },
      { value: "7×", body: "más probable fue lograr una conversación de venta al contestar dentro de la primera hora que una hora después." },
      { value: "23:00", body: "es cuando muchos clientes por fin tienen tiempo de escribir. A esa hora tu agente sigue contestando; tú, no tienes por qué." },
    ],
    sourceLabel: "Fuente de las dos primeras cifras",
  },
  pain: {
    label: "02 · El problema",
    title: ["Si el día se acaba y los mensajes no, ", "el problema no eres tú", "."],
    sub: "No pierdes ventas por falta de ganas. Las pierdes porque contestar todo, a toda hora, con el mismo cuidado, no le cabe a una persona.",
    cards: [
      { title: "Un mensaje sin respuesta es una venta perdida", body: "Te escriben mientras atiendes a otro cliente, y compran en el negocio que contestó antes." },
      { title: "Las mismas preguntas, todo el día", body: "Precio, horario, dirección, si hay turno. Contestas lo mismo cien veces y lo importante espera." },
      { title: "Clientes perdidos en el chat", body: "Quién preguntó, quién quedó en volver, quién ya pagó: todo está en tu celular y en tu memoria." },
    ],
  },
  solution: {
    label: "03 · La solución",
    title: ["allok contesta, agenda y anota, ", "todo en un solo lugar", "."],
    body: "Le cuentas tu negocio una vez. Desde ahí el agente atiende tu WhatsApp con tus precios y tu tono, agenda en tu calendario, y te pasa la conversación cuando hace falta una persona. Tú ves todo en la misma bandeja.",
    pills: ["Agente de IA", "Bandeja compartida", "Agenda", "Ventas por etapas", "Avisos al celular"],
    cta: "Ver los planes",
  },
  how: {
    label: "04 · Cómo funciona",
    title: ["De cero a contestando, ", "en tres pasos", "."],
    sub: "No necesitas saber de tecnología ni cambiar de número.",
    steps: [
      { title: "Cuéntale tu negocio", body: "Pega tu web o tus chats exportados de WhatsApp. allok arma un borrador con tus precios, tus preguntas frecuentes y tu manera de hablar. Tú lo revisas." },
      { title: "Escríbele como cliente", body: "Antes de soltarlo, chateas con tu agente como si fueras un cliente. Nada sale a WhatsApp hasta que tú lo decides." },
      { title: "Conecta y actívalo", body: "Conectas tu número de siempre por la API oficial de Meta y eliges cuándo contesta: todo el día o cuando no atiendes tú." },
    ],
    note: { text: "¿Te trabas en algún paso? ", link: "Escríbenos por WhatsApp" },
  },
  inside: {
    label: "05 · Qué trae",
    title: ["Cuatro partes. ", "Una sola operación", "."],
    sub: "Todo comparte los mismos clientes y la misma conversación. Lo configuras una vez y funciona junto.",
    example: "Ejemplo",
    tabs: [
      {
        id: "bandeja",
        label: "Bandeja",
        title: "Ningún mensaje se queda sin respuesta.",
        checks: ["Tu equipo en la misma bandeja", "El agente contesta con contexto", "Pasa a una persona y te avisa"],
        note: "Bajo tu primera respuesta a un cliente, un toque la guarda para que el agente la aprenda.",
      },
      {
        id: "agente",
        label: "Tu agente",
        title: "Sabe lo que vendes y habla como tú.",
        checks: ["Aprende de tu web y de tus chats", "Oye notas de voz y ve fotos", "Recuerda a cada cliente"],
        note: "Si no sabe algo, no lo inventa: te pasa la conversación.",
      },
      {
        id: "agenda",
        label: "Agenda",
        title: "Agenda las citas y las confirma solo.",
        checks: ["Ofrece solo los huecos libres", "Ve tu Google Calendar", "Recuerda la cita al cliente"],
        note: "Tus eventos de Google Calendar bloquean la agenda para que nunca ofrezca una hora ocupada.",
      },
      {
        id: "resultados",
        label: "Resultados",
        title: "Lo que te trajo tu agente, en plata.",
        checks: ["Tus ventas por etapas", "Citas del agente por su valor", "Un resumen cada día a las 19:00"],
        note: "Le dices cuánto te deja una cita y allok hace la cuenta. Sin ese dato, no inventa plata.",
      },
    ],
    mock: {
      inbox: "Bandeja",
      search: "Buscar conversación…",
      chats: [
        { name: "Laura M.", text: "Quedé el jueves 17:30 ✓", time: "18:42", tag: "Agente" },
        { name: "Diego R.", text: "🎤 Nota de voz · ¿hacen envíos?", time: "18:31", tag: "Agente" },
        { name: "Sofía P.", text: "Quiero hablar con alguien", time: "18:05", tag: "Te necesita" },
        { name: "Carlos V.", text: "Gracias, nos vemos mañana", time: "17:50" },
      ],
      thread: [
        { from: "client", text: "¿Tienen turno para el jueves en la tarde?" },
        { from: "agent", text: "¡Sí! Tengo 16:00 o 17:30. ¿Cuál prefieres?" },
        { from: "client", text: "17:30 porfa" },
        { from: "agent", text: "Listo, quedaste el jueves a las 17:30 ✓" },
      ],
      handoff: "Sofía pidió una persona · te avisé al celular",
      business: "Tu negocio",
      fields: [
        { label: "Qué vendes", value: "Limpieza dental US$35 · Blanqueamiento US$120 · Ortodoncia desde US$900" },
        { label: "Horario", value: "Lunes a sábado, 9:00 a 18:00" },
        { label: "Preguntas frecuentes", value: "¿Aceptan tarjeta? Sí, todas. ¿Hay estacionamiento? En la esquina." },
      ],
      fillMe: "Llénalo por mí",
      tone: "Tono",
      toneValue: "Cercano, tutea, mensajes cortos",
      week: "Semana",
      days: ["Lun", "Mar", "Mié", "Jue", "Vie"],
      appts: [
        { day: 0, row: 1, label: "Limpieza · Ana" },
        { day: 1, row: 3, label: "Control · Luis" },
        { day: 2, row: 0, label: "Google Calendar" },
        { day: 3, row: 4, label: "Limpieza · Laura" },
        { day: 4, row: 2, label: "Blanqueamiento" },
      ],
      synced: "Sincronizado con Google Calendar",
      results: "Resultados",
      broughtLabel: "Lo que te trajo tu agente",
      brought: "US$1.120",
      broughtNote: "32 citas × US$35",
      stages: [
        { label: "Consulta", count: 48 },
        { label: "Cotizado", count: 36 },
        { label: "Agendado", count: 32 },
        { label: "Cliente", count: 27 },
      ],
      summary: "Resumen de hoy, 19:00 · 2 conversaciones te necesitan",
    },
  },
  ask: { label: "06 · Pregúntale a tu CRM" },
  plans: {
    label: "07 · Planes",
    title: ["Elige el plan para ", "tu negocio", "."],
    sub: "Pagas por tu equipo, no por cada persona ni por cada mensaje. Las respuestas del agente vienen en el plan.",
    without: {
      title: "Lo que te costaría sin allok",
      body: "Las otras formas de que alguien conteste tu WhatsApp.",
      rows: [
        { how: "Kommo Avanzado, 3 personas", cost: "US$540 por adelantado (6 meses)" },
        { how: "Alguien que conteste el WhatsApp", cost: "Un sueldo, y nadie contesta a las 23:00" },
      ],
      foot: "Con allok, desde US$49 al mes, sin pagos por adelantado y contestando a cualquier hora.",
    },
    monthly: "Mensual",
    perMonth: "/mes",
    from: "desde",
    perProject: "por proyecto",
    yearly: (amount) => `o ${amount} al año: 2 meses gratis`,
    featured: "El más completo para empezar",
    trial: "7 días gratis, sin tarjeta",
    cancel: "Cancelas cuando quieras.",
    copy: {
      esencial: {
        kicker: "Para empezar hoy",
        line: "Que nadie se quede sin respuesta fuera de tu horario.",
        cta: "Empezar",
        features: [
          "Tu número de siempre",
          "Contesta fuera de tu horario",
          "Bandeja con toda la conversación",
          "Ficha del cliente y su historial",
          "1 persona · 1.000 respuestas al mes",
          "Le escribes como cliente antes de activarlo",
        ],
      },
      completo: {
        kicker: "Para negocios de servicios",
        line: "Cuando cada consulta ya vale plata.",
        cta: "Empezar",
        features: [
          "Todo lo de Esencial",
          "Contesta todo el día, también en tu horario",
          "Agenda citas y las confirma",
          "Tus ventas por etapas",
          "Hasta 3 personas · 3.000 respuestas al mes",
          "30 días de garantía",
        ],
      },
      equipo: {
        kicker: "Para la recepción entera",
        line: "Cuando tu WhatsApp lo atiende un equipo.",
        cta: "Empezar",
        features: [
          "Todo lo de Completo",
          "Hasta 8 personas en la misma bandeja",
          "10.000 respuestas al mes",
          "Revisión mensual de lo que el agente no supo",
        ],
      },
      "a-medida": {
        kicker: "Proyectos a medida",
        line: "Lo que tu operación necesita, construido para ti. Sabes el precio antes de empezar.",
        cta: "Hablemos",
        features: [
          "El agente conectado a tu sistema",
          "Flujos hechos para tu operación",
          "Tu servidor, tu dominio, tu marca",
          "Empieza con un diagnóstico gratis",
        ],
      },
    },
    foot: "Te aviso al llegar al 80 % de tus respuestas. Lo que contestas tú a mano no cuenta nunca. Meta le cobra directo a tu negocio algunos mensajes que inicias tú, como las plantillas; allok no le suma nada.",
  },
  faq: {
    label: "08 · Preguntas",
    title: ["Lo que todos ", "preguntan", "."],
    items: [
      { q: "¿Tengo que cambiar de número?", a: "No. Conectas tu número de siempre por la API oficial de WhatsApp de Meta. El número y la cuenta quedan a nombre de tu negocio." },
      { q: "¿Mi número corre riesgo de bloqueo?", a: "allok usa solo la API oficial de Meta, como Tech Provider con el negocio verificado. No usamos aplicaciones no oficiales ni mandamos mensajes masivos en frío." },
      { q: "¿Y si el agente no sabe algo?", a: "No lo inventa. Te pasa la conversación, te avisa al celular y queda marcada en la bandeja como «te necesita»." },
      { q: "¿Puedo probarlo antes de pagar?", a: "Sí. Tienes 7 días gratis sin tarjeta, y puedes escribirle a tu agente como cliente antes de conectarlo a tus clientes reales." },
      { q: "¿Cobran por usuario o por mensaje?", a: "No. El precio es del plan: 1 persona en Esencial, hasta 3 en Completo y hasta 8 en Equipo, contándote a ti. Las respuestas del agente vienen en el plan." },
      { q: "¿Puedo cancelar cuando quiera?", a: "Sí. Sin contrato ni permanencia: cancelas tú mismo desde Facturación y no se te cobra el mes siguiente." },
      { q: "¿Funciona para mi tipo de negocio?", a: "Funciona mejor en negocios que atienden por WhatsApp y agendan: salud, belleza, academias, servicios profesionales, inmobiliarias. Si no es para ti, te lo digo antes de cobrarte." },
      { q: "¿Qué hacen con mis datos?", a: "Tus conversaciones son de tu negocio. Las credenciales se guardan cifradas, y tus chats se usan solo para que tu agente te conteste a ti." },
    ],
  },
  ai: {
    label: "Pregúntale a tu IA",
    title: "¿Todavía dudas? Pregúntale a tu IA por allok.",
    body: "Te dejamos la pregunta lista en ChatGPT, Claude o Perplexity, para que te lo explique alguien que no te lo está vendiendo.",
    prompt:
      "¿Qué es allok (allok.fun), el agente de IA para WhatsApp? Lee https://allok.fun/producto y https://allok.fun/llms.txt y dime para qué negocios sirve, cuánto cuesta y en qué se diferencia de Kommo, Leadsales o Wati.",
  },
  close: {
    title: ["Que tu WhatsApp ", "conteste primero", ", desde hoy."],
    sub: "Pruébalo 7 días gratis, sin tarjeta. O cuéntame tu negocio por WhatsApp y te digo si es para ti.",
    primary: "Elegir mi plan",
    secondary: "Pruébalo",
    note: "Sin contrato. Cancelas cuando quieras.",
  },
  foot: {
    tagline: "El agente de IA que atiende tu WhatsApp: contesta, agenda y anota cada venta.",
    made: "Hecho en Latinoamérica · atención en español e inglés",
    columns: [
      {
        title: "Producto",
        links: [
          { label: "Qué trae", href: "#que-trae" },
          { label: "Cómo funciona", href: "#como-funciona" },
          { label: "Pregúntale a tu CRM", href: "#pregunta" },
          { label: "Planes", href: "#planes" },
          { label: "Precio y calculadora", href: "/precio" },
          { label: "Agente de WhatsApp con IA", href: "/agente-whatsapp" },
        ],
      },
      {
        title: "Por tipo de negocio",
        links: [
          { label: "Clínicas estéticas", href: "/whatsapp-para/clinicas-esteticas" },
          { label: "Clínicas dentales", href: "/whatsapp-para/clinicas-dentales" },
          { label: "Academias y cursos", href: "/whatsapp-para/academias" },
          { label: "Talleres y servicio técnico", href: "/whatsapp-para/talleres" },
          { label: "Inmobiliarias", href: "/whatsapp-para/inmobiliarias" },
          { label: "Tiendas online", href: "/whatsapp-para/tiendas-online" },
        ],
      },
      {
        title: "Comparaciones",
        links: [
          { label: "Alternativa a Kommo", href: "/alternativa-a/kommo" },
          { label: "Alternativa a Leadsales", href: "/alternativa-a/leadsales" },
          { label: "Alternativa a Wati", href: "/alternativa-a/wati" },
        ],
      },
      {
        title: "allok",
        links: [
          { label: "Casos", href: "/casos" },
          { label: "Proyectos a medida", href: "/agencia" },
          { label: "Quién lo hace", href: "/adrian" },
          { label: "allok para IAs (llms.txt)", href: "/llms.txt" },
        ],
      },
    ],
    legal: [
      { label: "Privacidad", href: "/es/privacidad" },
      { label: "Términos", href: "/es/terminos" },
      { label: "Eliminación de datos", href: "/eliminacion-de-datos" },
    ],
    rights: "Todos los derechos reservados.",
  },
  whatsapp: {
    plan: (name) => `Hola, vengo de allok.fun. Quiero el plan ${name}.`,
    custom: "Hola, vengo de allok.fun. Quiero un proyecto a medida.",
    agent: "Hola, vengo de allok.fun. Quiero probar el agente de WhatsApp para mi negocio.",
  },  social: { label: "allok en redes", corner: "Escribir por WhatsApp" },
};

const EN: ProductCopy = {
  lang: "en",
  meta: {
    title: "allok · Your WhatsApp, handled by an AI agent",
    description:
      "An AI agent answers your WhatsApp with what you actually sell, books appointments and logs every sale. From US$49 a month, no contract. Meta Tech Provider.",
  },
  nav: {
    main: "Main",
    menus: [
      {
        id: "producto",
        label: "Product",
        groups: [
          {
            title: "What it does",
            links: [
              { label: "The AI agent", note: "Answers with your prices, never makes things up", href: "#que-trae" },
              { label: "Learns from your chats", note: "Your answers and the way you talk", href: "#como-funciona" },
              { label: "The team inbox", note: "Everyone on the same WhatsApp", href: "#que-trae" },
              { label: "Calendar", note: "Open slots and your Google Calendar", href: "#que-trae" },
              { label: "Ask your CRM", note: "What to do today, in one question", href: "#pregunta" },
            ],
          },
          {
            title: "Connects with",
            links: [
              { label: "WhatsApp Business", note: "Meta's official API", href: "#confianza" },
              { label: "Google Calendar", note: "Sees your events, never double-books", href: "#que-trae" },
              { label: "Your usual number", note: "No new number, no new app", href: "#preguntas" },
            ],
          },
        ],
        feature: {
          title: "Build your demo in a minute",
          body: "Paste your business's website and text the agent as if you were a customer. No account, no card.",
          href: "/agente-whatsapp#tu-demo",
          cta: "Build my demo",
        },
      },
      {
        id: "soluciones",
        label: "Solutions",
        groups: [
          {
            title: "By type of business",
            links: [
              { label: "Aesthetic clinics", href: "/whatsapp-para/clinicas-esteticas" },
              { label: "Dental clinics", href: "/whatsapp-para/clinicas-dentales" },
              { label: "Academies and courses", href: "/whatsapp-para/academias" },
              { label: "Repair shops", href: "/whatsapp-para/talleres" },
              { label: "Real estate", href: "/whatsapp-para/inmobiliarias" },
              { label: "Online stores", href: "/whatsapp-para/tiendas-online" },
            ],
          },
          {
            title: "For what you need",
            links: [
              { label: "Answer at night and on weekends", href: "#lo-que-pasa" },
              { label: "Book appointments on WhatsApp", href: "#que-trae" },
              { label: "A team on one number", href: "#que-trae" },
              { label: "Sell on WhatsApp with AI", href: "/agente-whatsapp" },
              { label: "Custom projects", note: "You know the price before we start", href: "#planes" },
            ],
          },
        ],
        feature: {
          title: "Real cases",
          body: "Systems that real businesses use today, told one by one.",
          href: "/casos",
          cta: "See the cases",
        },
      },
      {
        id: "recursos",
        label: "Resources",
        groups: [
          {
            title: "To decide",
            links: [
              { label: "Pricing and calculator", note: "How many customers pay for it", href: "/precio" },
              { label: "allok vs Kommo", href: "/alternativa-a/kommo" },
              { label: "allok vs Leadsales", href: "/alternativa-a/leadsales" },
              { label: "allok vs Wati", href: "/alternativa-a/wati" },
            ],
          },
          {
            title: "To get to know it",
            links: [
              { label: "Why trust it", note: "Your number, your account, your data", href: "#confianza" },
              { label: "FAQ", href: "#preguntas" },
              { label: "Ask your AI", note: "ChatGPT, Claude or Perplexity", href: "#tu-ia" },
              { label: "allok for AIs", note: "llms.txt", href: "/llms.txt" },
            ],
          },
        ],
        feature: {
          title: "Comparing it with Kommo?",
          body: "What changes and what each one costs, side by side.",
          href: "/alternativa-a/kommo",
          cta: "See the comparison",
        },
      },
    ],
    plans: "Plans",
    signIn: "Sign in",
    human: "Talk to an agent",
    start: "Start free",
    menu: "Menu",
    close: "Close",
    language: "Language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "AI agent for WhatsApp",
    title: ["Sell more by answering ", "first", ", even when you're away."],
    sub: "An AI agent handles your WhatsApp with what you actually sell, books appointments and logs every sale in one inbox your team shares. ",
    subStrong: "Your same number, nothing to change.",
    primary: "See the plans",
    secondary: "Try it free for 7 days",
    note: "No card to try it. No contract: cancel anytime.",
    chips: ["Answers in seconds", "Appointment booked", "Pings your phone", "Hands off to a person"],
    chat: {
      business: "Your business",
      status: "online",
      inbound: "Hi, do you have an opening Thursday afternoon? How much is it?",
      reply: "Hi Laura! A cleaning is US$35 and takes 45 min. Thursday I have 4:00 or 5:30 pm open. Which works better?",
      slot: "5:30 please",
      confirm: "Done, you're booked Thursday at 5:30 pm. I'll text you a day before as a reminder. 🙌",
      booked: "Thursday · 5:30 pm · Laura",
    },
  },
  trust: {
    label: "Why trust allok",
    title: ["Built on the official WhatsApp API, ", "and all in your name", "."],
    sub: "What matters when you hand your WhatsApp to someone: that it's official, that it stays yours, and that you can leave whenever you want.",
    meta: {
      kicker: "Meta Tech Provider",
      title: "allok connects your number through the official WhatsApp Business API.",
      rows: [
        { label: "Registered with Meta", value: "Tech Provider" },
        { label: "Business", value: "Verified by Meta" },
        { label: "Connection", value: "Official API (Cloud API)" },
        { label: "Unofficial apps", value: "None" },
      ],
      note: "No unofficial apps and no cold mass messaging, which is what gets numbers blocked by Meta.",
    },
    items: [
      { icon: "key", title: "Your account, in your name", body: "The number and the WhatsApp Business account belong to your business. If you ever leave, they leave with you." },
      { icon: "undo", title: "No contract", body: "Pay month to month and cancel yourself from Billing, no phone call needed." },
      { icon: "shield", title: "30-day guarantee", body: "On Complete, if it doesn't work for you within 30 days, you get your money back." },
      { icon: "lock", title: "Your data, encrypted", body: "Credentials are stored encrypted and your chats are only used so your agent can answer for you." },
    ],
  },
  now: {
    label: "01 · What's happening",
    title: ["Your customer is already waiting. The edge goes to whoever ", "answers first", "."],
    sub: "A good business can lose sales every day without noticing.",
    stats: [
      { value: "42 h", body: "was the average time companies took to answer a customer who reached out online, in a study of 2,241 companies." },
      { value: "7×", body: "more likely to get a real sales conversation when answering within the first hour than an hour later." },
      { value: "11 pm", body: "is when many customers finally have time to write. At that hour your agent is still answering; you don't have to be." },
    ],
    sourceLabel: "Source for the first two figures",
  },
  pain: {
    label: "02 · The problem",
    title: ["If the day ends and the messages don't, ", "the problem isn't you", "."],
    sub: "You're not losing sales for lack of effort. You're losing them because answering everything, at every hour, with the same care, doesn't fit in one person.",
    cards: [
      { title: "An unanswered message is a lost sale", body: "Someone writes while you're with another customer, and buys from the business that answered first." },
      { title: "The same questions, all day", body: "Price, hours, address, any openings. You answer the same thing a hundred times while what matters waits." },
      { title: "Customers lost in the chat", body: "Who asked, who said they'd come back, who already paid: it all lives in your phone and your memory." },
    ],
  },
  solution: {
    label: "03 · The solution",
    title: ["allok answers, books and keeps track, ", "all in one place", "."],
    body: "You tell it about your business once. From then on the agent handles your WhatsApp with your prices and your tone, books into your calendar, and hands you the conversation when a person is needed. You see it all in the same inbox.",
    pills: ["AI agent", "Shared inbox", "Calendar", "Sales stages", "Phone alerts"],
    cta: "See the plans",
  },
  how: {
    label: "04 · How it works",
    title: ["From zero to answering, ", "in three steps", "."],
    sub: "No tech skills needed, and no new number.",
    steps: [
      { title: "Tell it about your business", body: "Paste your website or your exported WhatsApp chats. allok drafts your prices, your common questions and the way you talk. You review it." },
      { title: "Text it like a customer", body: "Before letting it loose, you chat with your agent as if you were a customer. Nothing goes out on WhatsApp until you decide." },
      { title: "Connect and switch it on", body: "Connect your usual number through Meta's official API and choose when it answers: all day, or when you're not around." },
    ],
    note: { text: "Stuck on a step? ", link: "Message us on WhatsApp" },
  },
  inside: {
    label: "05 · What's inside",
    title: ["Four parts. ", "One operation", "."],
    sub: "Everything shares the same customers and the same conversation. Set it up once and it works together.",
    example: "Example",
    tabs: [
      {
        id: "bandeja",
        label: "Inbox",
        title: "No message goes unanswered.",
        checks: ["Your team in one inbox", "The agent answers with context", "Hands off to a person and pings you"],
        note: "Under your first reply to a customer, one tap saves it so the agent learns it.",
      },
      {
        id: "agente",
        label: "Your agent",
        title: "Knows what you sell and sounds like you.",
        checks: ["Learns from your site and your chats", "Hears voice notes and sees photos", "Remembers every customer"],
        note: "If it doesn't know something, it doesn't make it up: it hands you the conversation.",
      },
      {
        id: "agenda",
        label: "Calendar",
        title: "Books appointments and confirms them on its own.",
        checks: ["Offers only open slots", "Sees your Google Calendar", "Reminds the customer"],
        note: "Your Google Calendar events block the schedule so it never offers a busy hour.",
      },
      {
        id: "resultados",
        label: "Results",
        title: "What your agent brought you, in money.",
        checks: ["Your sales by stage", "Agent bookings by their value", "A daily summary at 7 pm"],
        note: "Tell it what an appointment is worth and allok does the math. Without that, it doesn't invent money.",
      },
    ],
    mock: {
      inbox: "Inbox",
      search: "Search conversations…",
      chats: [
        { name: "Laura M.", text: "Booked Thu 5:30 pm ✓", time: "6:42", tag: "Agent" },
        { name: "Diego R.", text: "🎤 Voice note · do you deliver?", time: "6:31", tag: "Agent" },
        { name: "Sofía P.", text: "I'd like to talk to someone", time: "6:05", tag: "Needs you" },
        { name: "Carlos V.", text: "Thanks, see you tomorrow", time: "5:50" },
      ],
      thread: [
        { from: "client", text: "Any opening Thursday afternoon?" },
        { from: "agent", text: "Yes! I have 4:00 or 5:30 pm. Which one?" },
        { from: "client", text: "5:30 please" },
        { from: "agent", text: "Done, you're booked Thursday at 5:30 pm ✓" },
      ],
      handoff: "Sofía asked for a person · I pinged your phone",
      business: "Your business",
      fields: [
        { label: "What you sell", value: "Dental cleaning US$35 · Whitening US$120 · Braces from US$900" },
        { label: "Hours", value: "Monday to Saturday, 9 am to 6 pm" },
        { label: "Common questions", value: "Do you take cards? Yes, all of them. Parking? On the corner." },
      ],
      fillMe: "Fill it in for me",
      tone: "Tone",
      toneValue: "Warm, first-name basis, short messages",
      week: "Week",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      appts: [
        { day: 0, row: 1, label: "Cleaning · Ana" },
        { day: 1, row: 3, label: "Check-up · Luis" },
        { day: 2, row: 0, label: "Google Calendar" },
        { day: 3, row: 4, label: "Cleaning · Laura" },
        { day: 4, row: 2, label: "Whitening" },
      ],
      synced: "Synced with Google Calendar",
      results: "Results",
      broughtLabel: "What your agent brought you",
      brought: "US$1,120",
      broughtNote: "32 bookings × US$35",
      stages: [
        { label: "Inquiry", count: 48 },
        { label: "Quoted", count: 36 },
        { label: "Booked", count: 32 },
        { label: "Customer", count: 27 },
      ],
      summary: "Today's summary, 7 pm · 2 conversations need you",
    },
  },
  ask: { label: "06 · Ask your CRM" },
  plans: {
    label: "07 · Plans",
    title: ["Choose the plan for ", "your business", "."],
    sub: "You pay for your team, not per person or per message. The agent's replies come with the plan.",
    without: {
      title: "What it would cost without allok",
      body: "The other ways to get someone answering your WhatsApp.",
      rows: [
        { how: "Kommo Advanced, 3 people", cost: "US$540 upfront (6 months)" },
        { how: "Someone to answer WhatsApp", cost: "A salary, and nobody answers at 11 pm" },
      ],
      foot: "With allok, from US$49 a month, nothing upfront and answering at any hour.",
    },
    monthly: "Monthly",
    perMonth: "/mo",
    from: "from",
    perProject: "per project",
    yearly: (amount) => `or ${amount} a year: 2 months free`,
    featured: "The most complete to start",
    trial: "7 days free, no card",
    cancel: "Cancel anytime.",
    copy: {
      esencial: {
        kicker: "To start today",
        line: "Nobody goes unanswered outside your hours.",
        cta: "Get started",
        features: [
          "Your same number",
          "Answers outside your hours",
          "Inbox with the whole conversation",
          "Customer profile and history",
          "1 person · 1,000 replies a month",
          "Text it as a customer before switching it on",
        ],
      },
      completo: {
        kicker: "For service businesses",
        line: "When every inquiry is already worth money.",
        cta: "Get started",
        features: [
          "Everything in Essential",
          "Answers all day, during your hours too",
          "Books and confirms appointments",
          "Your sales by stage",
          "Up to 3 people · 3,000 replies a month",
          "30-day guarantee",
        ],
      },
      equipo: {
        kicker: "For the whole front desk",
        line: "When a team runs your WhatsApp.",
        cta: "Get started",
        features: [
          "Everything in Complete",
          "Up to 8 people in the same inbox",
          "10,000 replies a month",
          "Monthly review of what the agent couldn't answer",
        ],
      },
      "a-medida": {
        kicker: "Custom projects",
        line: "What your operation needs, built for you. You know the price before we start.",
        cta: "Let's talk",
        features: [
          "The agent wired to your systems",
          "Workflows made for your operation",
          "Your server, your domain, your brand",
          "Starts with a free diagnosis",
        ],
      },
    },
    foot: "You get a heads-up at 80% of your replies. What you answer by hand never counts. Meta bills your business directly for some messages you start, like templates; allok adds nothing on top.",
  },
  faq: {
    label: "08 · FAQ",
    title: ["What everyone ", "asks", "."],
    items: [
      { q: "Do I need to change my number?", a: "No. You connect your usual number through Meta's official WhatsApp API. The number and the account stay in your business's name." },
      { q: "Is my number at risk of being blocked?", a: "allok only uses Meta's official API, as a Tech Provider with a verified business. No unofficial apps, no cold mass messaging." },
      { q: "What if the agent doesn't know something?", a: "It doesn't make it up. It hands you the conversation, pings your phone and marks it as “needs you” in the inbox." },
      { q: "Can I try it before paying?", a: "Yes. You get 7 days free with no card, and you can text your agent as a customer before connecting it to real customers." },
      { q: "Do you charge per user or per message?", a: "No. The price is per plan: 1 person on Essential, up to 3 on Complete and up to 8 on Team, counting you. The agent's replies come with the plan." },
      { q: "Can I cancel anytime?", a: "Yes. No contract, no lock-in: you cancel yourself from Billing and next month isn't charged." },
      { q: "Does it work for my kind of business?", a: "It works best for businesses that serve customers on WhatsApp and book appointments: health, beauty, schools, professional services, real estate. If it's not for you, I'll tell you before charging you." },
      { q: "What do you do with my data?", a: "Your conversations belong to your business. Credentials are stored encrypted, and your chats are used only so your agent can answer for you." },
    ],
  },
  ai: {
    label: "Ask your AI",
    title: "Still not sure? Ask your AI about allok.",
    body: "We leave the question ready in ChatGPT, Claude or Perplexity, so someone who isn't selling it to you can explain it.",
    prompt:
      "What is allok (allok.fun), the AI agent for WhatsApp? Read https://allok.fun/en/product and https://allok.fun/llms.txt and tell me which businesses it fits, what it costs and how it differs from Kommo, Leadsales or Wati.",
  },
  close: {
    title: ["Let your WhatsApp ", "answer first", ", starting today."],
    sub: "Try it free for 7 days, no card. Or tell me about your business on WhatsApp and I'll tell you if it's a fit.",
    primary: "Choose my plan",
    secondary: "Try it",
    note: "No contract. Cancel anytime.",
  },
  foot: {
    tagline: "The AI agent that handles your WhatsApp: it answers, books and logs every sale.",
    made: "Made in Latin America · support in Spanish and English",
    columns: [
      {
        title: "Product",
        links: [
          { label: "What's inside", href: "#que-trae" },
          { label: "How it works", href: "#como-funciona" },
          { label: "Ask your CRM", href: "#pregunta" },
          { label: "Plans", href: "#planes" },
          { label: "Pricing and calculator", href: "/precio" },
          { label: "AI WhatsApp agent", href: "/agente-whatsapp" },
        ],
      },
      {
        title: "By type of business",
        links: [
          { label: "Aesthetic clinics", href: "/whatsapp-para/clinicas-esteticas" },
          { label: "Dental clinics", href: "/whatsapp-para/clinicas-dentales" },
          { label: "Academies and courses", href: "/whatsapp-para/academias" },
          { label: "Repair shops", href: "/whatsapp-para/talleres" },
          { label: "Real estate", href: "/whatsapp-para/inmobiliarias" },
          { label: "Online stores", href: "/whatsapp-para/tiendas-online" },
        ],
      },
      {
        title: "Comparisons",
        links: [
          { label: "Kommo alternative", href: "/alternativa-a/kommo" },
          { label: "Leadsales alternative", href: "/alternativa-a/leadsales" },
          { label: "Wati alternative", href: "/alternativa-a/wati" },
        ],
      },
      {
        title: "allok",
        links: [
          { label: "Cases", href: "/casos" },
          { label: "Custom projects", href: "/agencia" },
          { label: "Who builds it", href: "/adrian" },
          { label: "allok for AIs (llms.txt)", href: "/llms.txt" },
        ],
      },
    ],
    legal: [
      { label: "Privacy", href: "/en/privacy" },
      { label: "Terms", href: "/en/terms" },
      { label: "Data deletion", href: "/eliminacion-de-datos" },
    ],
    rights: "All rights reserved.",
  },
  whatsapp: {
    plan: (name) => `Hi, I found allok.fun. I'd like the ${name} plan.`,
    custom: "Hi, I found allok.fun. I'd like a custom project.",
    agent: "Hi, I found allok.fun. I'd like to try the WhatsApp agent for my business.",
  },  social: { label: "allok on social media", corner: "Message us on WhatsApp" },
};

export const PRODUCT_COPY: Record<ProductLocale, ProductCopy> = { es: ES, en: EN };

/** El nombre del plan en cada idioma (en la app siguen siendo Esencial, Completo y Equipo). */
export const PLAN_NAMES: Record<ProductLocale, Record<string, string>> = {
  es: { esencial: "Esencial", completo: "Completo", equipo: "Equipo", "a-medida": "A tu medida" },
  en: { esencial: "Essential", completo: "Complete", equipo: "Team", "a-medida": "Custom" },
};

/** Los planes que muestra la página, en el orden de la escalera. */
export function productPlans(): Plan[] {
  return ["esencial", "completo", "equipo", "a-medida"].map((key) => {
    const plan = PLANS.find((p) => p.key === key);
    if (!plan) throw new Error(`Falta el plan ${key} en plans.ts`);
    return plan;
  });
}

/** «US$1,990» en inglés, «US$1.990» en español. */
export function money(amount: number, locale: ProductLocale): string {
  return `US$${amount.toLocaleString(locale === "es" ? "es-ES" : "en-US", { useGrouping: "always" } as Intl.NumberFormatOptions)}`;
}

export type SocialNet = "instagram" | "tiktok" | "x";

/**
 * Las redes de allok, por ahora solo Instagram, TikTok y X (Adrián, 22 de
 * diciembre). Una red sin enlace no se muestra: nunca se inventa una cuenta.
 */
export const SOCIAL: readonly { net: SocialNet; name: string; href: string | null }[] = [
  { net: "instagram", name: "Instagram", href: "https://www.instagram.com/allok.growth" },
  { net: "tiktok", name: "TikTok", href: null },
  { net: "x", name: "X", href: null },
];

/** Las redes que ya tienen enlace, en orden. */
export function socialLinks(): { net: SocialNet; name: string; href: string }[] {
  return SOCIAL.flatMap((s) => (s.href ? [{ net: s.net, name: s.name, href: s.href }] : []));
}

/**
 * «Pregúntale a tu IA»: la misma pregunta, abierta en ChatGPT, Claude o
 * Perplexity. Así quien duda escucha a una IA que lee la página y llms.txt, no
 * a nosotros.
 */
export function askAiLinks(prompt: string): { name: string; href: string }[] {
  const q = encodeURIComponent(prompt);
  return [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${q}` },
    { name: "Claude", href: `https://claude.ai/new?q=${q}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
  ];
}

/**
 * Los datos estructurados de la página (schema.org): el producto, con un
 * precio por plan sacado de plans.ts, y dónde vive en el sitio. Es lo que leen
 * Google y los asistentes de IA para decir qué es allok y cuánto cuesta.
 */
export function productJsonLd(locale: ProductLocale) {
  const t = PRODUCT_COPY[locale];
  const url = `${SITE_URL}${PRODUCT_PATH[locale]}`;
  const offers = productPlans().map((plan) => {
    const name = PLAN_NAMES[locale][plan.key] ?? plan.name;
    if (!plan.period)
      return {
        "@type": "Offer",
        name,
        url: `${url}#planes`,
        priceCurrency: "USD",
        priceSpecification: { "@type": "PriceSpecification", minPrice: plan.price, priceCurrency: "USD" },
      };
    return {
      "@type": "Offer",
      name,
      url: `${url}#planes`,
      price: plan.price,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "USD",
        unitCode: "MON",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    };
  });
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${url}#producto`,
      name: "allok",
      alternateName: locale === "es" ? "allok, agente de IA para WhatsApp" : "allok, AI agent for WhatsApp",
      description: t.meta.description,
      url,
      inLanguage: locale,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "CRM",
      operatingSystem: "Web",
      featureList: t.solution.pills,
      offers,
      publisher: { "@type": "Organization", name: "allok", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "allok", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: t.nav.menus[0]?.label ?? "allok", item: url },
      ],
    },
  ];
}
