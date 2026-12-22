import { CASOS, HISTORIAS_EN_ORDEN, type Caso } from "./casos";
import type { Idioma } from "./idioma";

/** Las historias en inglés. Las imágenes, el orden y los proyectos salen de `casos.ts`; las capturas siguen en su idioma. */
type EnIngles = Pick<Caso, "sector" | "voz" | "headline" | "problem" | "outcome" | "built" | "adentro"> & { cover: [alt: string, label: string]; gallery: [alt: string, label: string][] };

const EN: Record<string, EnIngles> = {
  vistacampo: {
    sector: "Addiction treatment center",
    voz: "Nobody saw the stock until something ran out.",
    headline: "A delicate subject told with trust, and an operation that no longer loses inventory.",
    problem: "Families arrive afraid and full of questions. And behind the doors, kitchen, cleaning and maintenance moved supplies without anyone seeing the stock until something ran out.",
    built: ["A multilingual site with treatment, team, facilities and blog", "Content the team publishes without waiting for a developer", "A stockroom system by area: goods in, goods out and stock up to date", "Low stock alerts before it runs out"],
    outcome: "Two systems for the same client: outside, a site where information builds trust instead of anxiety; inside, every movement is on record and buying happens in time.",
    cover: ["Home of the Vistacampo site", "The site"],
    gallery: [["The founder's message on the Vistacampo site", "The center's story"], ["Sign-in by area to Vistacampo's stockroom system", "Stockroom by area"], ["The Vistacampo site on a phone", "On the phone"]],
  },
  soapy: {
    sector: "Laundry with several branches",
    voz: "Every order lived between a notebook and a chat.",
    headline: "Every order traced from drop-off to delivery, without getting lost on the way.",
    problem: "In a laundry every handoff is a place where an order can get lost: drop-off, washing, route and delivery lived in notebooks and chats.",
    built: ["Order drop-off in four steps", "Order status with history and balance due", "WhatsApp notices to the customer", "An owner's dashboard by branch, with expenses, inventory and reports"],
    outcome: "One service flow you can follow end to end, and an owner who sees the branches from a phone.",
    cover: ["Soapy's owner dashboard with income by branch", "The owner's dashboard"],
    gallery: [["Soapy's list of orders with their timeline", "Orders and their handoffs"], ["Creating a laundry order in Soapy", "Drop-off in four steps"], ["Business reports in Soapy", "Reports"]],
  },
  mistica: {
    sector: "Swim school",
    voz: "Knowing who owed took an afternoon of lists.",
    headline: "Students, attendance and payments telling the same story.",
    problem: "Classes, attendance and payments were in different places, and knowing who owed what was an afternoon of going through lists.",
    built: ["A phone system for instructors and admin", "Attendance by class and schedule", "Payments with due dates and reminders", "A dashboard with active students, collections and income"],
    outcome: "The team goes from students to schedules and payments without losing context, and pending payments show on one screen.",
    cover: ["Mística's students with their class and payment status, without names", "Students"],
    gallery: [["Mística's payments with their due dates, without names", "Payments"]],
  },
  samer: {
    sector: "Construction company",
    voz: "“How is mine going?”, all day, on the phone.",
    adentro: "I worked inside the construction company for three years, using data to make purchases, costs and the progress of each site visible. That is where I saw where a business gets stuck and where the money goes. The software came later.",
    headline: "Buyers watch their building grow without calling anyone.",
    problem: "Years go by between signing and delivery, and the sales team spent the day answering “how is mine going?”.",
    built: ["A site with the catalogue of projects and presales", "Construction progress for each development", "A record of hours and machine status for the workshop"],
    outcome: "The progress page takes the follow-up calls, and the workshop knows what state each machine is in.",
    cover: ["Home of the SAMER site", "The site"],
    gallery: [["About us on the SAMER site", "The company"], ["Hour log of SAMER's workshop", "The workshop"], ["The SAMER site on a phone", "On the phone"]],
  },
  rei: {
    sector: "Building management",
    voz: "One building, five tools and none of them talked.",
    headline: "The whole building in one place: fees, expenses, residents and documents.",
    problem: "A building is a single operation, but its information lived in five tools that didn't talk to each other.",
    built: ["Property management and collections", "A portal for residents", "A real estate CRM and marketplace", "Documents read by AI, supervised by a person"],
    outcome: "One shared view of the property, from management to the resident's experience.",
    cover: ["Home of REI", "The product"],
    gallery: [["REI's panel with the building in context", "The building in context"], ["REI on a phone", "On the phone"]],
  },
  "ainetworking-canada": {
    sector: "AI community in Canada",
    voz: "A new community with nowhere to arrive.",
    headline: "They launched with the platform inside, not with a waiting list.",
    problem: "A new community needs a useful place to go after signing up, not a welcome email.",
    built: ["A public site and a member platform", "Nine topic channels and a collaboration board", "Applications, events and a private area", "Sign-up with explicit consent"],
    outcome: "Whoever signs up finds someone to talk to the same day.",
    cover: ["Home of AiNetworking Canada", "The site"],
    gallery: [["How to take part in AiNetworking Canada", "How to take part"], ["AiNetworking Canada on a phone", "On the phone"]],
  },
  integra: {
    sector: "Digital transformation consultancy",
    voz: "The judgment lived in the owners' heads.",
    headline: "A consultancy that explains itself before the first meeting.",
    problem: "The firm's judgment was in its owners' heads; prospects reached the meeting without knowing what they were buying.",
    built: ["A company site with services and a diagnosis", "A blog and resources the team publishes on its own", "Technical SEO and real speed"],
    outcome: "What they publish works before the call, and the team publishes without waiting for a developer.",
    cover: ["Home of the Integra site", "The site"],
    gallery: [["The diagnosis on the Integra site", "The diagnosis"], ["Integra on a phone", "On the phone"]],
  },
  shopea: {
    sector: "Commerce over WhatsApp",
    voz: "The catalogue here, the sale over there.",
    headline: "From the catalogue to the chat where the sale really happens.",
    problem: "The catalogue was in one place and the conversation where people buy, in another.",
    built: ["A store with catalogue and checkout", "Payments in several currencies", "The order put together, ready to close on WhatsApp"],
    outcome: "One continuous path from finding the product to preparing the order.",
    cover: ["Home of Shopea", "The store"],
    gallery: [["How Shopea works: payments and prices", "How it works"], ["Shopea on a phone", "On the phone"]],
  },
};

export function historia(caso: Caso, idioma: Idioma): Caso {
  if (idioma === "es") return caso;
  const { cover, gallery, ...texto } = EN[caso.slug]!;
  return {
    ...caso,
    ...texto,
    cover: { ...caso.cover, alt: cover[0], label: cover[1] },
    gallery: caso.gallery.map((g, i) => ({ ...g, alt: gallery[i]![0], label: gallery[i]![1] })),
  };
}
export const historias = (idioma: Idioma) => HISTORIAS_EN_ORDEN.map((c) => historia(c, idioma));
/** Los casos que faltan por traducir. La prueba lo quiere vacío. */
export const SIN_TRADUCIR = CASOS.filter((c) => EN[c.slug]?.gallery.length !== c.gallery.length).map((c) => c.slug);
