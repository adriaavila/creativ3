import { notFound } from "next/navigation";
import { llmsTxtEn } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== "en") notFound();
  return new Response(llmsTxtEn(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
