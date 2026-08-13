interface CaseStudyCalloutProps {
  label: string
  value: string
  body: string
}

export default function CaseStudyCallout({ label, value, body }: CaseStudyCalloutProps) {
  return (
    <aside className="case-callout" aria-label={label}>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{body}</p>
      <i aria-hidden="true">+</i>
    </aside>
  )
}
