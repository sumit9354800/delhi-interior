import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { monogram } from "@/lib/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const data = await readFile(join(process.cwd(), "node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1A1613", color: "#FBF8F3", fontFamily: "C", fontSize: 38, paddingBottom: 4 }}>{monogram}</div>,
    { ...size, fonts: [{ name: "C", data, style: "italic" }] },
  );
}
