import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

type ExpandableCardProps = {
  className?: string
  actions?: ReactNode
  summaryContent?: ReactNode
  id: string
  title: string
  subtitle: string
  meta: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  expanded: boolean
  minimized: boolean
  actionLabel: string
  onToggle: () => void
  introduction?: string
  children: ReactNode
}

export function ExpandableCard({
  className = '',
  actions,
  summaryContent,
  id,
  title,
  subtitle,
  meta,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  expanded,
  minimized,
  actionLabel,
  onToggle,
  introduction,
  children,
}: ExpandableCardProps) {
  return (
    <article
      className={`experience-summary-card text-backdrop ${className}${expanded ? ' is-expanded' : minimized ? ' is-minimized' : ''}`}
    >
      <div className="experience-summary-card__topline">
        <span>{meta}</span>
      </div>
      <div className="experience-summary-card__identity">
        <div className="experience-summary-card__logo">
          <img
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="experience-summary-card__copy">
          <h3 id={`${id}-title`}>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>
      {introduction && (
        <p className="expandable-card__introduction">{introduction}</p>
      )}
      {summaryContent}
      {expanded && (
        <section
          className="experience-summary-card__details"
          id={`${id}-details`}
          aria-labelledby={`${id}-title`}
        >
          {children}
        </section>
      )}
      <div className="experience-summary-card__footer">
        {actions && (
          <div className="experience-summary-card__actions">{actions}</div>
        )}
        <span className="experience-summary-card__cue" aria-hidden="true">
          <span>{expanded ? 'Ocultar detalhes' : 'Ver detalhes'}</span>
          <ChevronDown size={17} />
        </span>
      </div>
      <button
        className="experience-summary-card__trigger"
        type="button"
        aria-label={`${expanded ? 'Ocultar' : 'Ver'} detalhes ${actionLabel}`}
        aria-expanded={expanded}
        aria-controls={expanded ? `${id}-details` : undefined}
        onClick={onToggle}
      />
    </article>
  )
}
