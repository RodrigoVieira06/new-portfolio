import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/portfolio'

export function ProjectCaseStudy({ project }: { project: Project }) {
  const study = project.caseStudy
  if (!study) return null

  return (
    <>
      <div className="experience-summary-card__context project-study__context">
        <h4 className="experience-summary-card__label">Origem do projeto</h4>
        <p>{study.background}</p>
        <h4 className="experience-summary-card__label project-study__heading">
          Decisões técnicas
        </h4>
        <dl className="project-study__decisions">
          {study.decisions.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <h4 className="experience-summary-card__label project-study__heading">
          Outras tecnologias
        </h4>
        <ul className="project-technologies">
          {project.technologies
            .filter(
              (technology) => !project.primaryTechnologies.includes(technology),
            )
            .map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
        </ul>
      </div>
      <div className="experience-summary-card__activities project-study__implementation">
        <h4 className="experience-summary-card__label">
          Recursos implementados
        </h4>
        <ul>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <h4 className="experience-summary-card__label project-study__heading">
          Consultar o código
        </h4>
        <p className="project-study__guide">
          Acesse os arquivos de rotas, cálculos e persistência no GitHub.
        </p>
        <div className="project-study__code-links">
          {study.codeLinks.map(({ label, url, description }) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              <span>
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <span>{description}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
