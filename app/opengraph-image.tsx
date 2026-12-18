import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, interior design studio in Rohini, Delhi`;

export default async function OpengraphImage() {
  const root = process.cwd(), fonts = join(root, "node_modules/@fontsource/cormorant-garamond/files");
  const [photo, regular] = await Promise.all([
    readFile(join(root, "photos/hero.jpg"), "base64"),
    readFile(join(fonts, "cormorant-garamond-latin-400-normal.woff")),
  ]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#FBF8F3", fontFamily: "C" }}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={`data:image/jpeg;base64,${photo}`} width={1200} height={675} style={{ position: "absolute", top: -22, left: 0 }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", background: "rgba(26,22,19,0.58)" }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
        <div style={{ fontSize: 40, display: "flex" }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 100, lineHeight: 0.95, letterSpacing: "-0.02em", maxWidth: 900, display: "flex" }}>Interior design in Rohini, Delhi</div>
          <div style={{ fontSize: 34, marginTop: 26, display: "flex" }}>Serving Delhi &amp; NCR</div>
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "C", data: regular }] },
  );
}
