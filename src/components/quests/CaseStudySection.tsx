import type { ReactNode } from 'react'

interface CaseStudySectionProps {
  id: string
  number: string
  title: string
  label: string
  children: ReactNode
  variant?: 'default' | 'wide' | 'impact'
}

export default function CaseStudySection({ id, number, title, label, children, variant = 'default' }: CaseStudySectionProps) {
  return (
    <section
      id={`case-study-${id}`}
      className={`case-section case-section--${variant}`}
      data-case-chapter={id}
      aria-labelledby={`case-study-${id}-title`}
    >
      <header className="case-section-heading">
        <span aria-hidden="true">{number}</span>
        <div>
          <p>{label}</p>
          <h2 id={`case-study-${id}-title`}>{title}</h2>
        </div>
      </header>
      <div className="case-section-content">{children}</div>
    </section>
  )
}
