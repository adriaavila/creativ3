import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_SIZE } from "./card";

// La imagen al compartir la portada (el sitio de producto, 9 de diciembre de 2026):
// la portada en tinta, su titular y el precio. Las manos son WebGL y no entran en
// una imagen; el titular las nombra. Instrument Serif Italic: SIL OFL 1.1, igual que Geist.

const INK = "#0b0d0e";
const PAPER = "#ffffff";
const SOFT = "rgba(255,255,255,0.62)";
const FAINT = "rgba(255,255,255,0.42)";
const BLUE = "#1f4bff";
const M = 72;

const fonts = Promise.all(
  ["Geist-Medium.ttf", "InstrumentSerif-Italic.ttf"].map((f) => readFile(join(process.cwd(), "src/lib/og", f))),
);

export const SITE_CARD_ALT = "allok. Suéltalo. Está en buenas manos. Un agente de IA para tu WhatsApp, US$99 al mes, hasta 3 personas de tu equipo.";

export async function siteHomeCard(): Promise<ImageResponse> {
  const [medium, serif] = await fonts;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: `${M - 12}px ${M}px ${M - 8}px`,
          background: INK,
          color: PAPER,
          fontFamily: "Geist",
        }}
      >
        <svg width="118" height="49" viewBox="0 0 282 116">
          <path
            d="M63 44V96 M63 70a26 26 0 1 1-52 0a26 26 0 1 1 52 0 M94 18V96 M125 18V96 M202.9 72.27A26 26 0 1 0 179.27 95.9 M231 18V96 M262 44L231 70L266 96"
            fill="none"
            stroke={PAPER}
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="195.38" cy="88.38" r="6.5" fill={BLUE} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 100, lineHeight: 1.04, letterSpacing: "-0.04em", fontWeight: 500 }}>Suéltalo. Está en</div>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 100, lineHeight: 1.04, letterSpacing: "-0.04em", fontWeight: 500 }}>
            <span>buenas</span>
            <span style={{ marginLeft: 26, fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 116, letterSpacing: "-0.01em" }}>manos.</span>
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 30, lineHeight: 1.3, color: SOFT }}>
            Un agente de IA para tu WhatsApp. US$99 al mes, hasta 3 personas.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: FAINT }}>
          <span>7 días gratis, sin tarjeta</span>
          <span>allok.fun</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist", data: medium!, style: "normal", weight: 500 },
        { name: "Instrument Serif", data: serif!, style: "italic", weight: 400 },
      ],
    },
  );
}
