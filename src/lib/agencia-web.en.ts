import { DESDE, FDE, PREGUNTAS, WA_MEDIDA } from "./agencia-web";
import { pide } from "./buenas-manos-cliente";
import type { Idioma } from "./idioma";

/** «Cómo trabajo» y las preguntas, en inglés. El español vive en `agencia-web.ts`. */
const FDE_EN = {
  titulo: "An engineer inside your operation.",
  bajada: "It's called a forward deployed engineer: someone who doesn't wait for a list of requirements, goes where the problem is, watches how the work gets done and builds right there.",
  antes: [
    ["You write a document with what you want", "I watch how your people work and tell you what's missing"],
    ["They walk you through progress in a meeting", "You see the screen and the fixed price before any code exists"],
    ["You swap your systems for a new one", "I connect the ones you use and build only what's missing"],
    ["It ends at delivery", "It ends when your team uses it"],
  ],
  pasos: [
    { titulo: "I come in", cuerpo: "I sit with whoever does the work. I see the chats, the spreadsheets and the systems as they are." },
    { titulo: "I draw it", cuerpo: "I show you the screen, the timeline and a fixed price. You decide before you pay." },
    { titulo: "I build it", cuerpo: "My AI agents write much of the code. I review all of it by hand." },
    { titulo: "It stays in use", cuerpo: "Nothing reaches your customers without your ok. I stay to keep it running." },
  ],
  senales: [
    "Three people type the same thing in three places.",
    "Your system goes halfway and the rest lives in a spreadsheet.",
    "Decisions wait for a report somebody puts together by hand.",
    "You want to use AI with your data and don't know where to start.",
  ],
  contrato: {
    titulo: "How we start.",
    pasos: [
      { titulo: "Diagnosis", precio: "Free, 45 minutes", cuerpo: "You tell me how your team works. You leave with the three processes where the most time or money is lost, and which one to tackle first." },
      { titulo: "Sprint", precio: `From ${DESDE}, fixed price`, cuerpo: "Two weeks to take one process off your team with AI agents. We measure how it was before and how it ends up." },
      { titulo: "Operation", precio: "Monthly fee agreed during the sprint", cuerpo: "The agents keep working. I look after them, review what they decide and improve them every month." },
    ],
  },
};

const PREGUNTAS_EN = [
  { q: "How much does a custom project cost?", a: `The diagnosis is free. The first sprint starts at ${DESDE}, with a fixed price for what I deliver and when. After that, a monthly fee so the agents keep running and improving.` },
  { q: "What is a forward deployed engineer?", a: "An engineer who works inside your operation instead of waiting for a list of requirements. They watch how the work gets done, build right there and stay until your team uses it. That is how I work on custom projects." },
  { q: "What kind of projects do you do?", a: "Web experiences that sell (sites, stores and landing pages), apps for the team's day to day (payments, inventory, orders, attendance) and AI agents that answer, book or read documents." },
  { q: "Can you guarantee that ChatGPT or Google will recommend me?", a: "No, and nobody can promise that. What I do is make your information clear, the same everywhere, and present on sites that AI and search engines read. Then we ask them the same questions and you see what changed." },
  { q: "Who do I talk to during the project?", a: "Whoever designs and builds it, from the first conversation to delivery. You don't go through a salesperson or an account manager." },
  { q: "What if I only want the WhatsApp agent?", a: "It's a separate product, ready to use: allok CRM. It has its own page, with its plans and prices. It speaks Spanish." },
];

export const fde = (idioma: Idioma) => (idioma === "en" ? FDE_EN : FDE);
export const preguntas = (idioma: Idioma): readonly { q: string; a: string }[] => (idioma === "en" ? PREGUNTAS_EN : PREGUNTAS);
export const waMedida = (idioma: Idioma) => (idioma === "en" ? pide("I want a custom project. What I need is: ", "en") : WA_MEDIDA);
