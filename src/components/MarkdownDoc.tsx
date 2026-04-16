import type { CSSProperties, ReactNode } from "react"
import Markdown from "react-markdown"
import type { Components } from "react-markdown"

const doc: CSSProperties = {
  fontSize: "0.95rem",
  lineHeight: 1.65,
  color: "#1a1a1a",
}

const h1: CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 700,
  margin: "0 0 0.75rem",
  lineHeight: 1.25,
  borderBottom: "1px solid #dee2e6",
  paddingBottom: "0.35rem",
}

const h2: CSSProperties = {
  fontSize: "1.2rem",
  fontWeight: 650,
  margin: "1.35rem 0 0.6rem",
  lineHeight: 1.3,
}

const h3: CSSProperties = {
  fontSize: "1.05rem",
  fontWeight: 600,
  margin: "1.1rem 0 0.5rem",
}

const p: CSSProperties = {
  margin: "0.5rem 0",
}

const ul: CSSProperties = {
  margin: "0.5rem 0",
  paddingLeft: "1.35rem",
}

const ol: CSSProperties = ul

const li: CSSProperties = {
  margin: "0.25rem 0",
}

const blockquote: CSSProperties = {
  margin: "0.75rem 0",
  padding: "0.5rem 0 0.5rem 1rem",
  borderLeft: "4px solid #6c757d",
  background: "#f1f3f5",
  color: "#343a40",
}

const hr: CSSProperties = {
  border: "none",
  borderTop: "1px solid #dee2e6",
  margin: "1.25rem 0",
}

const pre: CSSProperties = {
  margin: "0.75rem 0",
  padding: "1rem 1.1rem",
  overflow: "auto",
  background: "#1e1e1e",
  color: "#d4d4d4",
  borderRadius: 8,
  fontSize: "0.82rem",
  lineHeight: 1.5,
}

const inlineCode: CSSProperties = {
  fontSize: "0.88em",
  background: "#e9ecef",
  color: "#212529",
  padding: "0.15em 0.4em",
  borderRadius: 4,
}

const strong: CSSProperties = {
  fontWeight: 600,
}

const a: CSSProperties = {
  color: "#0d6efd",
  textDecoration: "underline",
  textUnderlineOffset: "0.12em",
}

function isBlockCode(className: string | undefined, children: ReactNode) {
  if (className && /language-[\w-]*/.test(className)) return true
  return String(children).includes("\n")
}

const markdownComponents: Components = {
  h1: ({ children }) => <h1 style={h1}>{children}</h1>,
  h2: ({ children }) => <h2 style={h2}>{children}</h2>,
  h3: ({ children }) => <h3 style={h3}>{children}</h3>,
  p: ({ children }) => <p style={p}>{children}</p>,
  ul: ({ children }) => <ul style={ul}>{children}</ul>,
  ol: ({ children }) => <ol style={ol}>{children}</ol>,
  li: ({ children }) => <li style={li}>{children}</li>,
  blockquote: ({ children }) => (
    <blockquote style={blockquote}>{children}</blockquote>
  ),
  hr: () => <hr style={hr} />,
  strong: ({ children }) => <strong style={strong}>{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} style={a} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  ),
  pre: ({ children }) => <pre style={pre}>{children}</pre>,
  code: ({ className, children, ...props }) => {
    if (isBlockCode(className, children)) {
      return (
        <code className={className} style={{ fontFamily: "inherit" }} {...props}>
          {children}
        </code>
      )
    }
    return (
      <code className={className} style={inlineCode} {...props}>
        {children}
      </code>
    )
  },
}

type MarkdownDocProps = {
  source: string
  /** Outer panel (padding, border, background) */
  style?: CSSProperties
  className?: string
}

export function MarkdownDoc({ source, style, className }: MarkdownDocProps) {
  return (
    <div className={className} style={{ ...doc, ...style }}>
      <Markdown components={markdownComponents}>{source}</Markdown>
    </div>
  )
}
