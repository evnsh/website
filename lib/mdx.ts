import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { z } from "zod"
import { SITE_NAME } from "@/lib/site"

const blogsDirectory = path.join(process.cwd(), "blogs")
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const datePattern = /^\d{4}-\d{2}-\d{2}$/

const blogMetadataSchema = z.object({
  title: z.string().trim().min(1),
  publishedAt: z.string().regex(datePattern),
  updatedAt: z.string().regex(datePattern).optional(),
  summary: z.string().trim().min(1),
  tags: z.array(z.string().trim().min(1)).default([]),
  author: z.string().trim().min(1).default(SITE_NAME),
  image: z.string().trim().min(1).optional(),
  imageAlt: z.string().trim().min(1).optional(),
  canonical: z.string().url().optional(),
  draft: z.boolean().default(false),
})

export type BlogMetadata = z.infer<typeof blogMetadataSchema>

export interface BlogPost extends BlogMetadata {
  slug: string
  content: string
  readingTime: number
  wordCount: number
}

function toUtcDate(date: string) {
  return new Date(`${date}T00:00:00.000Z`)
}

function isPublicPost(post: BlogMetadata) {
  return !post.draft && toUtcDate(post.publishedAt).getTime() <= Date.now()
}

function calculateReadingStats(content: string) {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>|[#>*_`\[\]()!-]/g, " ")
  const wordCount = plainText.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0
  return { wordCount, readingTime: Math.max(1, Math.ceil(wordCount / 225)) }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!slugPattern.test(slug)) return null

  const fullPath = path.join(blogsDirectory, `${slug}.mdx`)
  if (!fs.existsSync(fullPath)) return null

  try {
    const { data, content } = matter(fs.readFileSync(fullPath, "utf8"))
    const metadata = blogMetadataSchema.parse(data)
    if (!isPublicPost(metadata)) return null

    return { slug, ...metadata, content, ...calculateReadingStats(content) }
  } catch (error) {
    console.error(`Invalid blog post ${slug}:`, error)
    return null
  }
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const posts = await Promise.all(
      fs.readdirSync(blogsDirectory)
        .filter((name) => name.endsWith(".mdx"))
        .map((name) => getBlogPost(name.replace(/\.mdx$/, ""))),
    )

    return posts
      .filter((post): post is BlogPost => post !== null)
      .sort((a, b) => toUtcDate(b.publishedAt).getTime() - toUtcDate(a.publishedAt).getTime())
  } catch (error) {
    console.error("Error reading blog posts:", error)
    return []
  }
}

export function formatDate(dateString: string): string {
  return toUtcDate(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}

