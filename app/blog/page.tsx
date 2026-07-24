import type { Metadata } from "next"
import Link from "next/link"
import { AnimationToggle } from "@/components/animation-toggle"
import { ThemeToggle } from "@/components/theme-toggle"
import { formatDate, getAllBlogPosts } from "@/lib/mdx"
import { SITE_DESCRIPTION } from "@/lib/site"

export const metadata: Metadata = {
  title: "Blog",
  description: `Technical writing by Evan MORVAN about backend architecture, distributed systems, container security, edge computing, and developer platforms. ${SITE_DESCRIPTION}`,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", url: "/blog", title: "Blog | Evan MORVAN", description: "Engineering articles about backend architecture, distributed systems, security, and infrastructure." },
  twitter: { card: "summary_large_image", title: "Blog | Evan MORVAN", description: "Engineering articles about backend architecture, distributed systems, security, and infrastructure." },
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts()
  return (
    <main className="min-h-screen bg-white/40 dark:bg-black/40 text-gray-900 dark:text-white font-mono relative">
      <div className="py-16 relative z-10"><div className="max-w-3xl mx-auto px-8">
        <header className="mb-14">
          <div className="flex items-center justify-between mb-10">
            <Link href="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">← Home</Link>
            <div className="flex items-center gap-2"><AnimationToggle /><ThemeToggle /></div>
          </div>
          <h1 className="text-4xl font-medium">Engineering blog</h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">Notes on backend architecture, distributed and real-time systems, container security, edge computing, and developer platforms.</p>
          <Link href="/feed.xml" className="inline-block mt-4 text-sm underline underline-offset-4 decoration-2">Subscribe via RSS</Link>
        </header>
        <div className="space-y-10">
          {posts.map((post) => (
            <article key={post.slug}>
              <h2 className="text-xl font-medium"><Link href={`/blog/${post.slug}`} className="hover:underline underline-offset-4 decoration-2">{post.title}</Link></h2>
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{post.readingTime} min read</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{post.summary}</p>
              <ul aria-label="Topics" className="flex flex-wrap gap-2 mt-3">{post.tags.map((tag) => <li key={tag} className="text-xs px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800">{tag}</li>)}</ul>
            </article>
          ))}
        </div>
      </div></div>
    </main>
  )
}
