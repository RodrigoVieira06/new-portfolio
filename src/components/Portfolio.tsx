import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { useAnimatedCardSelection } from '../hooks/useCardTransition'
import { ProjectCaseStudy } from './ProjectCaseStudy'
import { SectionHeading } from './SectionHeading'
import { BrandIcon } from './ui/brand-icon'
import { CardCarousel } from './ui/card-carousel'
import { ExpandableCard } from './ui/expandable-card'
import { PrimaryTechnologies } from './ui/primary-technologies'

export function Portfolio() {
  const [selectedIndex, setSelectedIndex] = useAnimatedCardSelection()
  return (
    <section className="section work" id="portfolio">
      <SectionHeading title="Projetos" />
      <CardCarousel
        label="Projetos"
        itemLabels={projects.map(({ name }) => name)}
        expandedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        onNavigate={() => setSelectedIndex(null)}
      >
        {projects.map((project, index) => (
          <ExpandableCard
            key={project.name}
            className={`project-summary-card${project.caseStudy ? ' project-study-card' : ''}`}
            summaryContent={
              <PrimaryTechnologies
                technologies={project.primaryTechnologies}
                technologyLabels={project.technologyLabels}
                label={`Tecnologias principais do projeto ${project.name}`}
              />
            }
            actions={
              project.productionUrl ? (
                <div className="project-access">
                  <span>Site em produção</span>
                  <a
                    className="project-repository"
                    aria-label={`Acessar site do ${project.name}`}
                    href={project.productionUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Acessar site <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              ) : project.caseStudy && project.repositoryUrl ? (
                <div className="project-access">
                  <span>{project.caseStudy.availability}</span>
                  <a
                    className="project-repository"
                    aria-label="Ver código no GitHub"
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver código <BrandIcon name="github" size={15} />
                  </a>
                </div>
              ) : undefined
            }
            id={`project-${index}`}
            title={project.name}
            subtitle={project.category}
            meta={project.context}
            image={project.image}
            imageAlt={`Logo do projeto ${project.name}`}
            imageWidth={project.imageWidth}
            imageHeight={project.imageHeight}
            introduction={project.summary}
            expanded={selectedIndex === index}
            minimized={selectedIndex !== null && selectedIndex !== index}
            actionLabel={`do projeto ${project.name}`}
            onToggle={() =>
              setSelectedIndex((current) => (current === index ? null : index))
            }
          >
            <div className="project-preview">
              <img
                src={project.preview.src}
                alt={project.preview.alt}
                width={project.preview.width}
                height={project.preview.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            {project.caseStudy ? (
              <ProjectCaseStudy project={project} />
            ) : (
              <>
                <div className="experience-summary-card__context">
                  <h4 className="experience-summary-card__label">
                    Outras tecnologias
                  </h4>
                  <ul className="project-technologies">
                    {project.technologies
                      .filter(
                        (technology) =>
                          !project.primaryTechnologies.includes(technology),
                      )
                      .map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                  </ul>
                  {project.note && <p>{project.note}</p>}
                  {project.repositoryUrl && (
                    <a
                      className="project-repository"
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <BrandIcon name="github" size={16} /> Ver código no GitHub
                    </a>
                  )}
                </div>
                <div className="experience-summary-card__activities">
                  <h4 className="experience-summary-card__label">
                    O que desenvolvi
                  </h4>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </ExpandableCard>
        ))}
      </CardCarousel>
    </section>
  )
}
