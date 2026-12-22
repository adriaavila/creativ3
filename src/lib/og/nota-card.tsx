import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_CONTENT_TYPE, OG_SIZE } from "./card";

/** La imagen de una nota del cuaderno: lo que se cree, tachado; lo que se aprendió, con la raya azul debajo. */
export async function notaCard(cree: string, titulo: string): Promise<ImageResponse> {
  const [medium, semibold] = await Promise.all(["Geist-Medium.ttf", "Geist-SemiBold.ttf"].map((f) => readFile(join(process.cwd(), "src/lib/og", f))));
  const n = titulo.length;
  const cuerpo = n <= 30 ? 112 : n <= 48 ? 92 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px 64px 60px", background: "#0b0d0e", color: "#f1f2ee", fontFamily: "Geist" }}>
        <svg width="126" height="52" viewBox="0 0 282 116">
          <path d="M63 44V96 M63 70a26 26 0 1 1-52 0a26 26 0 1 1 52 0 M94 18V96 M125 18V96 M202.9 72.27A26 26 0 1 0 179.27 95.9 M231 18V96 M262 44L231 70L266 96" fill="none" stroke="#f1f2ee" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="195.38" cy="88.38" r="6.5" fill="#1f4bff" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 500, color: "#a5abb1", textDecoration: "line-through", textDecorationColor: "#4d74ff" }}>{cree}</div>
          <div style={{ display: "flex", marginTop: 26, fontSize: cuerpo, fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.045em" }}>{titulo}</div>
          <div style={{ display: "flex", marginTop: 30, width: 300, height: 7, borderRadius: 7, background: "#1f4bff" }} />
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      headers: { "content-type": OG_CONTENT_TYPE },
      fonts: [
        { name: "Geist", data: medium!, style: "normal", weight: 500 },
        { name: "Geist", data: semibold!, style: "normal", weight: 600 },
      ],
    },
  );
}
