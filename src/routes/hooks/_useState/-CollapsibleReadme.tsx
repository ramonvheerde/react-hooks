import { MarkdownDoc } from "../../../components/MarkdownDoc"

const readmePanelStyle = {
  marginBottom: "1.75rem",
  padding: "1rem 1.25rem",
  background: "#f8f9fa",
  borderRadius: 8,
  border: "1px solid #e9ecef",
}

const summaryStyle = {
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "1rem",
  color: "#212529",
  userSelect: "none" as const,
}

const readmeBodyStyle = {
  marginTop: "0.85rem",
  paddingTop: "0.85rem",
  borderTop: "1px solid #dee2e6",
}

type CollapsibleReadmeProps = {
  useStateReadme: string
}

export function CollapsibleReadme({ useStateReadme }: CollapsibleReadmeProps) {
  return (
    <article aria-label="useState uitleg" style={readmePanelStyle}>
      <details>
        <summary style={summaryStyle}>Uitleg</summary>
        <div style={readmeBodyStyle}>
          <MarkdownDoc source={useStateReadme} />
        </div>
      </details>
    </article>
  )
}
