type PrimaryTechnologiesProps = {
  technologies: string[]
  label: string
  technologyLabels?: Record<string, string>
}

export function PrimaryTechnologies({
  technologies,
  label,
  technologyLabels,
}: PrimaryTechnologiesProps) {
  return (
    <div className="primary-technologies">
      <p>Tecnologias principais</p>
      <ul aria-label={label}>
        {technologies.map((technology) => (
          <li key={technology} aria-label={technology} title={technology}>
            {technologyLabels?.[technology] ?? technology}
          </li>
        ))}
      </ul>
    </div>
  )
}
