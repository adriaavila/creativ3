import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/contact";
import { clientIp, createWindowLimiter } from "@/lib/demo-rate-limit";
import { inscripcionSchema, type Inscripcion } from "@/lib/mide-tu-negocio";
import { saveInscripcion } from "@/lib/mide-tu-negocio-db";

export const dynamic = "force-dynamic";

const perDay = createWindowLimiter(5, 24 * 60 * 60 * 1000);

/** Guarda la inscripción y avisa a Adrián. La medición se agenda a mano por ahora. */
export async function POST(request: Request) {
  const parsed = inscripcionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return Response.json({ error: { code: "invalid", field } }, { status: 400 });
  }
  if (!perDay.take(clientIp(request.headers))) {
    return Response.json({ error: { code: "rate_limited" } }, { status: 429 });
  }
  const d = parsed.data;
  const [saved, notified] = await Promise.all([
    saveInscripcion(d).catch((error) => {
      console.error("[mide-tu-negocio] no se guardó", error);
      return false;
    }),
    notify(d).catch((error) => {
      console.error("[mide-tu-negocio] no se avisó", error);
      return false;
    }),
  ]);
  if (!saved && !notified) return Response.json({ error: { code: "unavailable" } }, { status: 503 });
  return Response.json({ ok: true });
}

async function notify(d: Inscripcion): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return false;
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to: process.env.OPS_ALERT_EMAIL || CONTACT_EMAIL,
    ...(d.email ? { replyTo: d.email } : {}),
    subject: `Mide tu negocio: ${d.negocio} · ${d.ciudad}`,
    text: [`${d.negocio} (${d.ciudad}) pidió que lo midamos.`, `WhatsApp: ${d.whatsapp}`, d.email ? `Correo: ${d.email}` : null, "Dio permiso para un mensaje de prueba en los próximos 7 días."]
      .filter(Boolean)
      .join("\n"),
  });
  if (error) throw new Error(error.message);
  return true;
}
