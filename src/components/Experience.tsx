import { experiences } from '../data/portfolio'
import { useAnimatedCardSelection } from '../hooks/useCardTransition'
import { SectionHeading } from './SectionHeading'
import { CardCarousel } from './ui/card-carousel'
import { ExpandableCard } from './ui/expandable-card'
import { PrimaryTechnologies } from './ui/primary-technologies'

export function Experience() {
  const [selectedIndex, setSelectedIndex] = useAnimatedCardSelection()
  return (
    <section className="section experience" id="experiencia">
      <SectionHeading
        title="Experiência profissional"
        description="Da automação de testes ao desenvolvimento de interfaces, bibliotecas de componentes e microfrontends."
      />
      <CardCarousel
        label="Experiências profissionais"
        itemLabels={experiences.map(({ company }) => company)}
        maxVisible={3}
        expandedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        onNavigate={() => setSelectedIndex(null)}
      >
        {experiences.map((experience, index) => (
          <ExpandableCard
            key={experience.company}
            className="professional-summary-card"
            introduction={
              selectedIndex === index ? undefined : experience.summary
            }
            summaryContent={
              <PrimaryTechnologies
                technologies={experience.primaryTechnologies}
                label={`Tecnologias principais da experiência na ${experience.company}`}
              />
            }
            id={`experience-${index}`}
            title={experience.company}
            subtitle={experience.role}
            meta={experience.period}
            image={experience.image}
            imageAlt={`Logo da ${experience.company}`}
            imageWidth={experience.imageWidth}
            imageHeight={experience.imageHeight}
            expanded={selectedIndex === index}
            minimized={selectedIndex !== null && selectedIndex !== index}
            actionLabel={`da experiência na ${experience.company}`}
            onToggle={() =>
              setSelectedIndex((current) => (current === index ? null : index))
            }
          >
            <div className="experience-summary-card__context">
              <p className="experience-summary-card__label">Contexto</p>
              <p>{experience.summary}</p>
              {experience.previousRoles && (
                <div className="experience-summary-card__history">
                  <h4>Cargos anteriores</h4>
                  {experience.previousRoles.map((item) => (
                    <div key={item.role}>
                      <p>
                        <strong>{item.role}</strong>
                        <span>{item.period}</span>
                      </p>
                      <p>{item.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="experience-summary-card__activities">
              <p className="experience-summary-card__label">Contribuições</p>
              <ul>
                {experience.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </ExpandableCard>
        ))}
      </CardCarousel>
    </section>
  )
}
