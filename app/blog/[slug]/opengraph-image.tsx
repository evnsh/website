import { ImageResponse } from "next/og"
import { getBlogPost } from "@/lib/mdx"

export const alt = "Technical article by Evan MORVAN"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function ArticleOpenGraphImage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug)

  return new ImageResponse(
    <div style={{ background: "#0a0a0a", color: "#fafafa", display: "flex", flexDirection: "column", fontFamily: "monospace", height: "100%", justifyContent: "space-between", padding: "76px 84px", width: "100%" }}>
      <div style={{ color: "#a3a3a3", display: "flex", fontSize: 28, justifyContent: "space-between", width: "100%" }}>
        <span>evan.sh / blog</span><span>Evan MORVAN</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 60, fontWeight: 600, letterSpacing: "-2px", lineHeight: 1.08, maxWidth: 1040 }}>
          {post?.title ?? "Technical writing by Evan MORVAN"}
        </div>
        {post && <div style={{ color: "#a3a3a3", fontSize: 25, marginTop: 30 }}>{post.tags.join("  ·  ")}</div>}
      </div>
    </div>,
    size,
  )
}
