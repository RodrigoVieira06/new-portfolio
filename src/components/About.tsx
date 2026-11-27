import { ChevronDown } from 'lucide-react'
import { profile, skills } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const featuredSkills = new Set([
  'React',
  'TypeScript',
  'Angular',
  'Next.js',
  'Jest e RTL',
  'Storybook',
])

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
        <div className="about__skills text-backdrop">
          <h3>Tecnologias e ferramentas</h3>
          <ul className="skills-grid">
            {skills
              .filter(({ name }) => featuredSkills.has(name))
              .map(({ name, iconUrl }) => (
                <li className="skill-card" key={name}>
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt=""
                      width={22}
                      height={22}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <strong>{name}</strong>
                </li>
              ))}
          </ul>
          <details className="about__toolset">
            <summary>
              <ChevronDown size={16} aria-hidden="true" />
              Outras tecnologias
            </summary>
            <div className="about__toolset-panel">
              <ul className="about__toolset-list">
                {skills
                  .filter(({ name }) => !featuredSkills.has(name))
                  .map(({ name }) => (
                    <li key={name}>{name}</li>
                  ))}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}
