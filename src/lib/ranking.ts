/**
 * «¿Cuánto tarda tu negocio en responder?»: el ranking por ciudad y la nota
 * privada de cada negocio. Las mediciones las hace una persona a mano desde un
 * número normal (WhatsApp no permite escribirle en frío a negocios con un bot),
 * y las páginas solo muestran lo medido, con su fecha. Las mediciones reales no
 * se guardan en este repositorio, que es público (ver `ranking-data.ts`).
 *
 * Reglas que esta capa hace cumplir:
 * - Un mensaje automático («gracias por escribir») no cuenta como respuesta.
 * - Sin respuesta real en 48 h, el intento cuenta como «sin respuesta».
 * - En público solo sale con nombre quien aceptó salir; el resto va en la cifra
 *   general, sin nombres.
 */

export const LIMITE_MS = 48 * 60 * 60 * 1000;

/** En qué momento se escribió: ahí está el dolor que allok resuelve (noches y fines de semana). */
export type Franja = "laboral" | "noche" | "fin-de-semana";

export type Intento = {
  franja: Franja;
  /** ISO, hora local con zona, p. ej. 2026-12-21T20:15:00-05:00 */
  enviado: string;
  /** Primera respuesta escrita por alguien (no el mensaje automático). Sin valor = no contestó. */
  respondio?: string;
  /** ¿Contestó lo que se le preguntó (precio, cita, horario)? */
  contestoLaPregunta?: boolean;
};

export type Negocio = {
  /** Código de la nota privada: largo y al azar, nunca el nombre. */
  codigo: string;
  nombre: string;
  rubro: string;
  /** Solo con su permiso, después de darle la nota. */
  aceptaSalir: boolean;
  intentos: Intento[];
};

export type Ciudad = {
  slug: string;
  nombre: string;
  pais: string;
  /** Zona horaria IANA: las horas de los mensajes se muestran como las vivió el negocio. */
  zona: string;
  /** Sin fecha de publicación, la página dice «medición en curso» y no muestra cifras. */
  publicado?: string;
  /** Rango de fechas en que se midió, como se lee: «21 al 26 de diciembre de 2026». */
  periodo?: string;
  negocios: Negocio[];
};

/** Minutos hasta la primera respuesta real, o null si no contestó dentro de 48 h. */
export function minutosDeRespuesta(i: Intento): number | null {
  if (!i.respondio) return null;
  const ms = Date.parse(i.respondio) - Date.parse(i.enviado);
  if (!Number.isFinite(ms) || ms < 0 || ms > LIMITE_MS) return null;
  return ms / 60000;
}

/** Rapidez: 60 puntos como máximo. */
export function puntosRapidez(min: number | null): number {
  if (min === null) return 0;
  if (min < 5) return 60;
  if (min < 30) return 45;
  if (min < 120) return 30;
  if (min < 12 * 60) return 15;
  return 0;
}

/**
 * Nota de 0 a 100 de un intento: rapidez (60) + contestó la pregunta (25) +
 * contestó fuera del horario laboral (15). Un intento en horario laboral que
 * se contesta bien gana esos 15 también: no se castiga a quien solo fue medido
 * en horario.
 */
export function notaIntento(i: Intento): number {
  const min = minutosDeRespuesta(i);
  if (min === null) return 0;
  const pregunta = i.contestoLaPregunta ? 25 : 0;
  // Fuera de horario solo suma si contestó antes de 2 h: el cliente de las 21:00 no espera a mañana.
  const fuera = min < 120 ? 15 : 0;
  return puntosRapidez(min) + pregunta + fuera;
}

/** La nota del negocio: el promedio de sus intentos, redondeado. */
export function notaNegocio(n: Negocio): number {
  if (n.intentos.length === 0) return 0;
  const total = n.intentos.reduce((s, i) => s + notaIntento(i), 0);
  return Math.round(total / n.intentos.length);
}

/** La respuesta más típica del negocio: mediana de sus intentos; null si ninguno tuvo respuesta. */
export function minutosTipicos(n: Negocio): number | null {
  const ms = n.intentos.map(minutosDeRespuesta);
  if (ms.every((m) => m === null)) return null;
  return mediana(ms.map((m) => (m === null ? Infinity : m)));
}

export function mediana(xs: number[]): number {
  if (xs.length === 0) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

export type Resumen = {
  negocios: number;
  intentos: number;
  /** Mediana de minutos de todos los intentos, contando «sin respuesta» como el peor caso. Infinity = más de la mitad no contestó. */
  medianaMin: number;
  sinRespuesta: number;
  /** Intentos de noche o fin de semana, y cuántos de ellos tuvieron respuesta antes de 2 h. */
  fueraDeHorario: number;
  fueraDeHorarioRapido: number;
  menosDe5Min: number;
};

export function resumen(c: Ciudad): Resumen {
  const todos = c.negocios.flatMap((n) => n.intentos);
  const mins = todos.map(minutosDeRespuesta);
  const fuera = todos.filter((i) => i.franja !== "laboral");
  return {
    negocios: c.negocios.length,
    intentos: todos.length,
    medianaMin: mediana(mins.map((m) => (m === null ? Infinity : m))),
    sinRespuesta: mins.filter((m) => m === null).length,
    fueraDeHorario: fuera.length,
    fueraDeHorarioRapido: fuera.filter((i) => {
      const m = minutosDeRespuesta(i);
      return m !== null && m < 120;
    }).length,
    menosDe5Min: mins.filter((m) => m !== null && m < 5).length,
  };
}

/** La mediana de la ciudad para mostrar, o null si la ciudad no está publicada o más de la mitad no contestó. */
export function medianaPublica(c: Ciudad): number | null {
  const { intentos, medianaMin } = resumen(c);
  return c.publicado && intentos > 0 && Number.isFinite(medianaMin) ? medianaMin : null;
}

export type Puesto = { puesto: number; negocio: Negocio; nota: number; minutos: number | null };

/** Todos los negocios ordenados por nota (y, a igual nota, por rapidez). */
export function tabla(c: Ciudad): Puesto[] {
  return c.negocios
    .map((negocio) => ({ negocio, nota: notaNegocio(negocio), minutos: minutosTipicos(negocio) }))
    .sort((a, b) => b.nota - a.nota || (a.minutos ?? Infinity) - (b.minutos ?? Infinity))
    .map((p, i) => ({ ...p, puesto: i + 1 }));
}

/** Lo público: solo los que aceptaron salir y tienen buena nota, los 10 primeros. */
export function podioPublico(c: Ciudad, max = 10): Puesto[] {
  return tabla(c)
    .filter((p) => p.negocio.aceptaSalir && p.nota >= 60)
    .slice(0, max);
}

/** «4 min», «1 h 20 min», «más de 48 h». */
export function duracion(min: number | null): string {
  if (min === null || !Number.isFinite(min)) return "sin respuesta en 48 h";
  if (min < 1) return "menos de 1 min";
  const total = Math.round(min);
  if (total < 60) return `${total} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** La insignia que el negocio puede compartir, o null si su nota no la gana. */
export function insignia(n: Negocio): string | null {
  const min = minutosTipicos(n);
  if (min !== null && min < 5) return "Responde en menos de 5 minutos";
  if (min !== null && min < 30) return "Responde en menos de 30 minutos";
  return null;
}

export const CODIGO_RE = /^[a-z0-9]{10,32}$/;

/** El registro del CRM, marcado para saber qué vino del ranking. */
export function registroDesde(origen: "ranking" | "nota" | "mide"): string {
  const url = new URL("https://whatsapp.allok.fun/register");
  url.searchParams.set("utm_source", "web");
  url.searchParams.set("utm_medium", "ranking");
  url.searchParams.set("utm_campaign", origen);
  return url.toString();
}
