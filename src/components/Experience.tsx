import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { experiences } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { CardCarousel } from './ui/card-carousel'

export function Experience() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  return (
    <section className="section experience" id="experiencia">
      <SectionHeading
        eyebrow="02 / EXPERIÊNCIA"
        title="Trajetória profissional"
        description="Empresas, responsabilidades e tecnologias que fazem parte da minha atuação desde 2019."
      />
      <CardCarousel
        label="Experiências profissionais"
        itemLabels={experiences.map(({ company }) => company)}
        maxVisible={3}
        expandedIndex={selectedIndex}
        onNavigate={() => setSelectedIndex(null)}
      >
        {experiences.map((experience, index) => (
          <article
            className={`experience-summary-card${
              selectedIndex === index
                ? ' is-expanded'
                : selectedIndex !== null
                  ? ' is-minimized'
                  : ''
            }`}
            key={experience.company}
          >
            <div className="experience-summary-card__topline">
              <span>0{index + 1}</span>
              <span>{experience.period}</span>
            </div>
            <div className="experience-summary-card__logo">
              <img
                src={experience.image}
                alt={`Logo da ${experience.company}`}
                width={experience.imageWidth}
                height={experience.imageHeight}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="experience-summary-card__copy">
              <h3 id={`experience-company-${index}`}>{experience.company}</h3>
              <p>{experience.role}</p>
            </div>

            {selectedIndex === index && (
              <section
                className="experience-summary-card__details"
                id={`experience-details-${index}`}
                aria-labelledby={`experience-company-${index}`}
              >
                <div className="experience-summary-card__context">
                  <p className="experience-summary-card__label">Contexto</p>
                  <p>{experience.summary}</p>
                  {experience.previousRoles && (
                    <div className="experience-summary-card__history">
                      <h4>Trajetória anterior na empresa</h4>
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
                  <p className="experience-summary-card__label">
                    Principais atuações
                  </p>
                  <ul>
                    {experience.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            <span className="experience-summary-card__cue" aria-hidden="true">
              <span>
                {selectedIndex === index ? 'Recolher card' : 'Ver detalhes'}
              </span>
              <ArrowUpRight size={17} />
            </span>
            <button
              className="experience-summary-card__trigger"
              type="button"
              aria-label={`${selectedIndex === index ? 'Ocultar' : 'Ver'} detalhes da experiência na ${experience.company}`}
              aria-expanded={selectedIndex === index}
              aria-controls={
                selectedIndex === index
                  ? `experience-details-${index}`
                  : undefined
              }
              onClick={() =>
                setSelectedIndex((current) =>
                  current === index ? null : index,
                )
              }
            />
          </article>
        ))}
      </CardCarousel>
    </section>
  )
}
