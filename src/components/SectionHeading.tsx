type Props = { title: string; description?: string }
export function SectionHeading({ title, description }: Props) {
  return (
    <div className="section-heading text-backdrop">
      <h2>{title}</h2>
      {description && <span>{description}</span>}
    </div>
  )
}
