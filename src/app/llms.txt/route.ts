import { llmsTxt } from "@/lib/llms";

// Qué es allok y cuánto cuesta, en texto, para agentes de IA (src/lib/llms.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
