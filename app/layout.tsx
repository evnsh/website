import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { AnimationProvider } from "@/components/animation-provider"
import { SubtlePatternBackground } from "@/components/subtle-pattern-background"
import {
  AVATAR_URL,
  BRAND_ALIASES,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
  X_HANDLE,
  serializeJsonLd,
} from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: "evan.sh",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: SITE_KEYWORDS,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "evan.sh",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    creator: X_HANDLE,
    site: X_HANDLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  category: "technology",
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  alternateName: BRAND_ALIASES,
  url: SITE_URL,
  image: AVATAR_URL,
  jobTitle: "Backend and Distributed Systems Engineer",
  description: SITE_DESCRIPTION,
  homeLocation: { "@type": "Place", name: "Nice, France" },
  knowsAbout: SITE_KEYWORDS.slice(1),
  sameAs: SOCIAL_LINKS,
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "evan.sh",
  alternateName: BRAND_ALIASES,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  author: { "@id": `${SITE_URL}/#person` },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([personSchema, websiteSchema]) }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
          <AnimationProvider>
            <SubtlePatternBackground />
            <Suspense fallback={null}>{children}</Suspense>
          </AnimationProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
