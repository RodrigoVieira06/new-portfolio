import { education } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section className="section education" id="formacao">
      <SectionHeading
        title="Formação acadêmica"
        description="Graduação em Análise e Desenvolvimento de Sistemas pela FAETERJ-Rio e formação técnica pelo IFRJ."
      />
      <div className="education__grid">
        {education.map((item) => (
          <article className="education-card" key={item.institution}>
            <div className="education-card__logo">
              <img
                src={item.image}
                alt={`Logo da ${item.institution}`}
                width={item.imageWidth}
                height={item.imageHeight}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="education-card__content text-backdrop">
              <h3>{item.institution}</h3>
              <p>{item.course}</p>
              {item.period && <time>{item.period}</time>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
