import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useState,
} from 'react'

type CardCarouselProps = {
  label: string
  itemLabels: string[]
  children: ReactNode[]
  maxVisible?: number
  expandedIndex?: number | null
  onNavigate?: () => void
}

const getVisibleCount = (maxVisible: number) => {
  if (typeof window === 'undefined' || !window.matchMedia) return maxVisible
  if (window.matchMedia('(max-width: 760px)').matches) return 1
  if (window.matchMedia('(max-width: 1024px)').matches) {
    return Math.min(2, maxVisible)
  }
  return maxVisible
}

export function CardCarousel({
  label,
  itemLabels,
  children,
  maxVisible = 3,
  expandedIndex = null,
  onNavigate,
}: CardCarouselProps) {
  const [visibleCount, setVisibleCount] = useState(() =>
    getVisibleCount(maxVisible),
  )
  const [startIndex, setStartIndex] = useState(0)
  const maxStartIndex = Math.max(0, children.length - visibleCount)
  const hasPrevious = startIndex > 0
  const hasNext = startIndex < maxStartIndex
  const visibleItems = children.slice(startIndex, startIndex + visibleCount)

  useEffect(() => {
    if (!window.matchMedia) return

    const mobileQuery = window.matchMedia('(max-width: 760px)')
    const tabletQuery = window.matchMedia('(max-width: 1024px)')
    const updateVisibleCount = () =>
      setVisibleCount(getVisibleCount(maxVisible))

    mobileQuery.addEventListener?.('change', updateVisibleCount)
    tabletQuery.addEventListener?.('change', updateVisibleCount)

    return () => {
      mobileQuery.removeEventListener?.('change', updateVisibleCount)
      tabletQuery.removeEventListener?.('change', updateVisibleCount)
    }
  }, [maxVisible])

  useEffect(() => {
    setStartIndex((current) => Math.min(current, maxStartIndex))
  }, [maxStartIndex])

  useEffect(() => {
    const expandedItemIsVisible =
      expandedIndex === null ||
      (expandedIndex >= startIndex &&
        expandedIndex < startIndex + visibleItems.length)

    if (!expandedItemIsVisible) onNavigate?.()
  }, [expandedIndex, onNavigate, startIndex, visibleItems.length])

  const showPrevious = () => {
    onNavigate?.()
    setStartIndex((current) => Math.max(0, current - 1))
  }
  const showNext = () => {
    onNavigate?.()
    setStartIndex((current) => Math.min(maxStartIndex, current + 1))
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return

    if (event.key === 'ArrowLeft' && hasPrevious) {
      event.preventDefault()
      showPrevious()
    }
    if (event.key === 'ArrowRight' && hasNext) {
      event.preventDefault()
      showNext()
    }
  }

  const expandedVisibleIndex =
    expandedIndex === null ? -1 : expandedIndex - startIndex
  const hasExpandedItem =
    expandedVisibleIndex >= 0 && expandedVisibleIndex < visibleItems.length
  const trackStyle = {
    gridTemplateColumns: visibleItems
      .map((_, index) => {
        if (!hasExpandedItem) return 'minmax(0, 1fr)'
        return index === expandedVisibleIndex
          ? 'minmax(0, 2.35fr)'
          : 'minmax(112px, .4fr)'
      })
      .join(' '),
  } as CSSProperties
  const progress = children.length
    ? ((startIndex + visibleItems.length) / children.length) * 100
    : 0

  return (
    <section
      className="card-carousel"
      aria-label={label}
      aria-roledescription="carrossel"
      tabIndex={children.length > visibleCount ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      <div className="card-carousel__viewport">
        <div
          className="card-carousel__track"
          key={`${startIndex}-${visibleCount}`}
          style={trackStyle}
        >
          {visibleItems.map((child, visibleIndex) => {
            const itemIndex = startIndex + visibleIndex
            return (
              <fieldset
                className="card-carousel__item"
                key={itemLabels[itemIndex]}
              >
                <legend className="sr-only">
                  {itemIndex + 1} de {children.length}: {itemLabels[itemIndex]}
                </legend>
                {child}
              </fieldset>
            )
          })}
        </div>
      </div>

      {hasPrevious && (
        <button
          className="card-carousel__arrow card-carousel__arrow--previous"
          type="button"
          onClick={showPrevious}
          aria-label="Ver itens anteriores"
        >
          <ArrowLeft aria-hidden="true" size={21} />
        </button>
      )}
      {hasNext && (
        <button
          className="card-carousel__arrow card-carousel__arrow--next"
          type="button"
          onClick={showNext}
          aria-label="Ver próximos itens"
        >
          <ArrowRight aria-hidden="true" size={21} />
        </button>
      )}

      <div className="card-carousel__footer" aria-live="polite">
        <span className="card-carousel__progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </span>
        <span>
          {String(startIndex + 1).padStart(2, '0')}—
          {String(startIndex + visibleItems.length).padStart(2, '0')} /{' '}
          {String(children.length).padStart(2, '0')}
        </span>
      </div>
    </section>
  )
}
