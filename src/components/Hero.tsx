import { ArrowDownRight } from 'lucide-react'
import { useState } from 'react'
import portrait360 from '../assets/personal/rodrigo-360.webp'
import portrait660 from '../assets/personal/rodrigo-660.webp'
import portrait990 from '../assets/personal/rodrigo-990.webp'
import { profile } from '../data/portfolio'
import { BrandIcon } from './ui/brand-icon'
import { Button } from './ui/button'

export function Hero() {
  const [portraitReady, setPortraitReady] = useState(false)

  return (
    <section className="hero" id="inicio">
      <div className="hero__copy text-backdrop">
        <h1>
          Rodrigo
          <br />
          <em>Vieira Lima.</em>
        </h1>
        <div className="hero__description">
          <p className="hero__role">{profile.role}</p>
          <p className="hero__intro">{profile.introduction}</p>
        </div>
        <div className="hero__actions">
          <Button asChild>
            <a href="#experiencia">
              Ver trajetória <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="ghost">
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <BrandIcon name="github" size={18} /> GitHub
            </a>
          </Button>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__portrait">
          <img
            className={
              portraitReady
                ? 'hero__portrait-image is-ready'
                : 'hero__portrait-image'
            }
            src={portrait660}
            srcSet={`${portrait360} 360w, ${portrait660} 660w, ${portrait990} 990w`}
            sizes="(max-width: 760px) 220px, 330px"
            alt="Rodrigo Vieira Lima"
            width={660}
            height={996}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={(event) => {
              const image = event.currentTarget
              const showPortrait = () => setPortraitReady(true)
              if (typeof image.decode === 'function') {
                void image.decode().then(showPortrait, showPortrait)
              } else {
                showPortrait()
              }
            }}
            onError={() => setPortraitReady(true)}
          />
        </div>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hero__social text-backdrop"
        >
          <BrandIcon name="linkedin" size={18} /> LinkedIn
        </a>
      </div>
    </section>
  )
}
