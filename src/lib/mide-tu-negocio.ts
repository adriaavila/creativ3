import { z } from "zod";

/**
 * «Mide tu negocio»: el dueño pide que allok le escriba UNA vez, a una hora al
 * azar de los próximos 7 días, para medir cuánto tarda en responder. Como lo
 * pidió él, allok puede escribirle desde su número oficial con una plantilla
 * aprobada: es la parte del ranking que escala sin escribirle a nadie en frío.
 * Sin la casilla de permiso marcada no se guarda nada.
 */
export const inscripcionSchema = z.object({
  negocio: z.string().trim().min(2).max(120),
  ciudad: z.string().trim().min(2).max(80),
  whatsapp: z
    .string()
    .trim()
    .transform((s) => s.replace(/[^\d+]/g, ""))
    .refine((s) => /^\+?\d{8,15}$/.test(s), "whatsapp"),
  email: z.union([z.literal(""), z.string().trim().email().max(160)]).default(""),
  permiso: z.literal(true),
});

export type Inscripcion = z.infer<typeof inscripcionSchema>;
