import { isValidElement, type ReactNode } from "react"
import Link from "next/link"
import type { MDXComponents } from "mdx/types"
import { Table } from "./table"

const headingClasses = {
  2: "text-2xl font-medium mb-4 mt-8",
  3: "text-xl font-medium mb-3 mt-6",
  4: "text-lg font-medium mb-2 mt-4",
} as const

function textFromNode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textFromNode).join("")
  if (isValidElement<{ children?: ReactNode }>(node)) return textFromNode(node.props.children)
  return ""
}

function headingId(children: ReactNode) {
  return textFromNode(children).toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
}

function Heading({ level, children }: { level: 2 | 3 | 4; children: ReactNode }) {
  const id = headingId(children)
  const Tag = `h${level}` as const
  return (
    <Tag id={id} className={`${headingClasses[level]} group scroll-mt-24 text-gray-900 dark:text-white`}>
      <a href={`#${id}`} className="no-underline" aria-label={`Link to ${textFromNode(children)}`}>{children}</a>
    </Tag>
  )
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => <Heading level={2}>{children}</Heading>,
    h2: ({ children }) => <Heading level={2}>{children}</Heading>,
    h3: ({ children }) => <Heading level={3}>{children}</Heading>,
    h4: ({ children }) => <Heading level={4}>{children}</Heading>,
    p: ({ children }) => <p className="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">{children}</p>,
    ul: ({ children }) => <ul className="mb-4 ml-6 list-disc space-y-2 text-gray-700 dark:text-gray-300">{children}</ul>,
    ol: ({ children }) => <ol className="mb-4 ml-6 list-decimal space-y-2 text-gray-700 dark:text-gray-300">{children}</ol>,
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => <blockquote className="border-l-4 border-neutral-300 dark:border-neutral-600 pl-4 my-6 italic text-gray-600 dark:text-gray-400">{children}</blockquote>,
    code: ({ children, ...props }) => {
      if ("data-theme" in props) return <code {...props}>{children}</code>
      return <code className="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-sm font-mono text-gray-800 dark:text-gray-200">{children}</code>
    },
    pre: ({ children, ...props }) => <pre className="bg-neutral-100 dark:bg-neutral-900 p-4 rounded-lg overflow-x-auto mb-6 text-sm font-mono border border-neutral-200 dark:border-neutral-700 w-full whitespace-pre" {...props}>{children}</pre>,
    a: ({ href = "", children, ...props }) => {
      const className = "text-gray-900 dark:text-white underline underline-offset-4 decoration-2 hover:decoration-neutral-400 dark:hover:decoration-neutral-500 transition-colors"
      if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} className={className} {...props}>{children}</Link>
      const external = href.startsWith("http")
      return <a href={href} className={className} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {...props}>{children}</a>
    },
    strong: ({ children }) => <strong className="font-semibold text-gray-900 dark:text-white">{children}</strong>,
    em: ({ children }) => <em className="italic text-gray-700 dark:text-gray-300">{children}</em>,
    hr: () => <hr className="my-8 border-neutral-300 dark:border-neutral-600" />,
    table: ({ children }) => <div className="overflow-x-auto mb-6"><table className="w-full border-collapse border border-neutral-300 dark:border-neutral-600">{children}</table></div>,
    th: ({ children }) => <th className="border border-neutral-300 dark:border-neutral-600 bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-left font-medium text-gray-900 dark:text-white">{children}</th>,
    td: ({ children }) => <td className="border border-neutral-300 dark:border-neutral-600 px-4 py-2 text-gray-700 dark:text-gray-300">{children}</td>,
    Table,
    ...components,
  }
}
