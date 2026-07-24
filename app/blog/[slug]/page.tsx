import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import rehypePrettyCode from "rehype-pretty-code"
import { AnimationToggle } from "@/components/animation-toggle"
import { CopyLinkButton } from "@/components/copy-link-button"
import { useMDXComponents } from "@/components/mdx-components"
import { ThemeToggle } from "@/components/theme-toggle"
import { formatDate, getAllBlogPosts, getBlogPost } from "@/lib/mdx"
import { SITE_NAME, SITE_URL, absoluteUrl, serializeJsonLd } from "@/lib/site"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return (await getAllBlogPosts()).map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } }

  const canonical = post.canonical ?? absoluteUrl(`/blog/${post.slug}`)
  const socialImage = post.image ?? absoluteUrl(`/blog/${post.slug}/opengraph-image`)
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    authors: [{ name: post.author, url: SITE_URL }],
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.summary,
      siteName: "evan.sh",
      publishedTime: `${post.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${post.updatedAt ?? post.publishedAt}T00:00:00.000Z`,
      authors: [SITE_URL],
      tags: post.tags,
      images: [{ url: socialImage, width: 1200, height: 630, alt: post.imageAlt ?? post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images: [socialImage] },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) notFound()

  const allPosts = await getAllBlogPosts()
  const relatedPosts = allPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({ candidate, score: candidate.tags.filter((tag) => post.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ candidate }) => candidate)
  const canonical = post.canonical ?? absoluteUrl(`/blog/${post.slug}`)
  const socialImage = absoluteUrl(post.image ?? `/blog/${post.slug}/opengraph-image`)
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonical}#article`,
      headline: post.title,
      description: post.summary,
      image: [socialImage],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      wordCount: post.wordCount,
      keywords: post.tags.join(", "),
      inLanguage: "en",
      mainEntityOfPage: canonical,
      author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: post.author, url: SITE_URL },
      publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: canonical },
      ],
    },
  ]
  const components = useMDXComponents({})

  return (
    <main className="min-h-screen bg-white/40 dark:bg-black/40 text-gray-900 dark:text-white font-mono relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemas) }} />
      <div className="py-16 relative z-10"><div className="max-w-4xl mx-auto px-8">
        <article>
          <header className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <nav aria-label="Breadcrumb" className="text-sm text-gray-600 dark:text-gray-400"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/blog">Blog</Link></nav>
              <div className="flex items-center gap-2"><AnimationToggle /><ThemeToggle /></div>
            </div>
            <h1 className="text-4xl font-medium leading-tight">{post.title}</h1>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">{post.summary}</p>
            <div aria-label="Article metadata" className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-sm text-gray-600 dark:text-gray-400">
              <span>By {post.author}</span><span aria-hidden="true">·</span><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{post.readingTime} min read</span>
            </div>
            <ul aria-label="Topics" className="flex flex-wrap gap-2 mt-4">{post.tags.map((tag) => <li key={tag} className="text-xs px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800">{tag}</li>)}</ul>
          </header>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <MDXRemote source={post.content} components={components} options={{ blockJS: false, mdxOptions: { rehypePlugins: [[rehypePrettyCode, { theme: { dark: "vesper", light: "github-light" } }]] } }} />
          </div>
        </article>
        {relatedPosts.length > 0 && <aside aria-labelledby="more-writing" className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-700"><h2 id="more-writing" className="text-xl font-medium mb-4">More engineering writing</h2><ul className="space-y-3">{relatedPosts.map((related) => <li key={related.slug}><Link href={`/blog/${related.slug}`} className="hover:underline underline-offset-4 decoration-2">{related.title}</Link></li>)}</ul></aside>}
        <footer className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-700"><div className="flex items-center justify-between"><Link href="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">← All articles</Link><CopyLinkButton /></div></footer>
      </div></div>
    </main>
  )
}
