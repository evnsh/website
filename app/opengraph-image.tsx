import { ImageResponse } from "next/og"
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site"

export const alt = `${SITE_NAME} — Backend & Distributed Systems Engineer`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "flex-start",
        background: "#0a0a0a",
        color: "#fafafa",
        display: "flex",
        flexDirection: "column",
        fontFamily: "monospace",
        height: "100%",
        justifyContent: "center",
        padding: "84px",
        width: "100%",
      }}
    >
      <div style={{ color: "#a3a3a3", fontSize: 30, marginBottom: 24 }}>evan.sh</div>
      <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: "-3px" }}>{SITE_NAME}</div>
      <div style={{ color: "#d4d4d4", fontSize: 34, lineHeight: 1.35, marginTop: 28, maxWidth: 950 }}>
        {SITE_DESCRIPTION}
      </div>
    </div>,
    size,
  )
}
