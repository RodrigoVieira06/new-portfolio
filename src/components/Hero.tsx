import { ArrowDownRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import personalPhoto from '../assets/personal/personalPhoto.jpg'
import { profile } from '../data/portfolio'
import type { OpeningStage } from '../hooks/useOpeningSequence'
import { BrandIcon } from './ui/brand-icon'
import { Button } from './ui/button'

type HeroProps = {
  openingStage: OpeningStage
}

export function Hero({ openingStage }: HeroProps) {
  const [isPortraitReady, setIsPortraitReady] = useState(false)
  const showTitle = openingStage !== 'empty'
  const showPortrait = !['empty', 'title'].includes(openingStage)
  const showDescription = !['empty', 'title', 'portrait'].includes(openingStage)
  const isComplete = openingStage === 'complete'

  useEffect(() => {
    let isActive = true
    const portrait = new Image()
    const markPortraitAsReady = () => {
      if (isActive) setIsPortraitReady(true)
    }

    portrait.src = personalPhoto

    if (typeof portrait.decode === 'function') {
      void portrait.decode().then(markPortraitAsReady, markPortraitAsReady)
    } else {
      portrait.addEventListener('load', markPortraitAsReady, { once: true })
      portrait.addEventListener('error', markPortraitAsReady, { once: true })
    }

    return () => {
      isActive = false
    }
  }, [])

  return (
    <section className="hero" id="inicio">
      {showTitle && (
        <div className="hero__copy text-backdrop">
          <h1>
            Rodrigo
            <br />
            <em>Vieira Lima.</em>
          </h1>
          {showDescription && (
            <div className="hero__description">
              <p className="hero__role">{profile.role}</p>
              <p className="hero__intro">{profile.introduction}</p>
            </div>
          )}
          {isComplete && (
            <div className="hero__actions">
              <Button asChild>
                <a href="#experiencia">
                  Ver trajetória <ArrowDownRight size={18} />
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  <BrandIcon name="github" size={18} /> GitHub
                </a>
              </Button>
            </div>
          )}
        </div>
      )}
      {showPortrait && (
        <div className="hero__visual">
          <div className="hero__portrait">
            <img
              className={`hero__portrait-image${isPortraitReady ? ' is-ready' : ''}`}
              src={personalPhoto}
              alt="Rodrigo Vieira Lima"
              width={3264}
              height={4928}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="hero__orbit orbit--one" />
          <div className="hero__orbit orbit--two" />
          {isComplete && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__social"
            >
              <BrandIcon name="linkedin" size={18} /> LinkedIn
            </a>
          )}
        </div>
      )}
    </section>
  )
}
