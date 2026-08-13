interface ProjectDetailSectionProps {
  index: string
  title: string
  items?: string[]
  note?: string
}

export default function ProjectDetailSection({ index, title, items = [], note }: ProjectDetailSectionProps) {
  return (
    <section className="quests-detail-section">
      <div className="quests-detail-section-heading">
        <span>{index}</span>
        <h3>{title}</h3>
      </div>
      {note && <p className="quests-detail-section-note">{note}</p>}
      <div className="quests-detail-section-body">
        {items.map((item, itemIndex) => <p key={`${index}-${itemIndex}`}>{item}</p>)}
      </div>
    </section>
  )
}
