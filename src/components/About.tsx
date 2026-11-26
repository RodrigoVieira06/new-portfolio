import { profile, skills } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
export function About() {
  return (
    <section className="section about" id="sobre">
      <SectionHeading title="Sobre mim" />
      <div className="about__content">
        <div className="text-backdrop">
          {profile.biography.map((paragraph, index) => (
            <p className={index === 0 ? 'lead' : undefined} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="skills-grid">
          {skills.map(({ name, category, iconUrl }) => (
            <article className="skill-card" key={name}>
              <img
                className="skill-card__icon"
                src={iconUrl}
                alt=""
                width={23}
                height={23}
                loading="lazy"
                decoding="async"
              />
              <div>
                <strong>{name}</strong>
                <span>{category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
