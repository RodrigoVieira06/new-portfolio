import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { runCardTransition } from '../../hooks/useCardTransition'

type CardCarouselProps = {
  label: string
  itemLabels: string[]
  children: ReactNode[]
  maxVisible?: number
  expandedIndex?: number | null
  onNavigate?: () => void
  onSelect?: (index: number) => void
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
  onSelect,
}: CardCarouselProps) {
  const motionId = `carousel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const lastPosition = useRef<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  const focusSelected = useRef(false)
  const focusedArrow = useRef<'previous' | 'next' | null>(null)
  const [visibleCount, setVisibleCount] = useState(() =>
    getVisibleCount(maxVisible),
  )
  const [startIndex, setStartIndex] = useState(0)
  const maxStartIndex = Math.max(0, children.length - visibleCount)
  const hasPrevious = startIndex > 0
  const hasNext = startIndex < maxStartIndex
  const hasExpandedItem =
    expandedIndex !== null &&
    expandedIndex >= 0 &&
    expandedIndex < children.length
  const windowStart = hasExpandedItem
    ? Math.max(0, expandedIndex - 1)
    : startIndex
  const windowEnd = hasExpandedItem
    ? Math.min(children.length, expandedIndex + 2)
    : startIndex + visibleCount
  const visibleItems = children.slice(windowStart, windowEnd)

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
    if (expandedIndex !== null) {
      setStartIndex(
        Math.min(
          maxStartIndex,
          Math.max(0, expandedIndex - Math.floor(visibleCount / 2)),
        ),
      )
    }
  }, [expandedIndex, maxStartIndex, visibleCount])

  useEffect(() => {
    if (!focusSelected.current || expandedIndex === null) return
    rootRef.current
      ?.querySelectorAll<HTMLButtonElement>('.experience-summary-card__trigger')
      [expandedIndex - windowStart]?.focus({ preventScroll: true })
    focusSelected.current = false
  }, [expandedIndex, windowStart])

  useLayoutEffect(() => {
    if (!focusedArrow.current) return
    const current = focusedArrow.current
    focusedArrow.current = null
    const nextArrow =
      current === 'previous' && !hasPrevious
        ? 'next'
        : current === 'next' && !hasNext
          ? 'previous'
          : null
    if (nextArrow) {
      rootRef.current
        ?.querySelector<HTMLButtonElement>(
          `.card-carousel__arrow--${nextArrow}`,
        )
        ?.focus({ preventScroll: true })
    }
  }, [startIndex, hasPrevious, hasNext])

  useLayoutEffect(() => {
    const position = `${startIndex}:${expandedIndex}:${visibleCount}`
    const previous = lastPosition.current
    lastPosition.current = position
    if (
      !previous ||
      previous === position ||
      typeof document.startViewTransition === 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    )
      return
    const items = rootRef.current?.querySelectorAll<HTMLElement>(
      '.card-carousel__item',
    )
    const animations = Array.from(items ?? []).map((item) =>
      item.animate?.(
        [
          { opacity: 0.55, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      ),
    )
    return () => {
      animations.forEach((animation) => {
        animation?.cancel()
      })
    }
  }, [startIndex, expandedIndex, visibleCount])

  const showPrevious = () => {
    if (
      document.activeElement?.classList.contains(
        'card-carousel__arrow--previous',
      )
    ) {
      focusedArrow.current = 'previous'
    }
    runCardTransition(() => {
      onNavigate?.()
      setStartIndex((current) => Math.max(0, current - 1))
    })
  }
  const showNext = () => {
    if (
      document.activeElement?.classList.contains('card-carousel__arrow--next')
    ) {
      focusedArrow.current = 'next'
    }
    runCardTransition(() => {
      onNavigate?.()
      setStartIndex((current) => Math.min(maxStartIndex, current + 1))
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (
      hasExpandedItem &&
      onSelect &&
      (event.target === event.currentTarget ||
        (event.target instanceof HTMLButtonElement &&
          event.target.classList.contains('experience-summary-card__trigger')))
    ) {
      const next =
        event.key === 'ArrowLeft'
          ? expandedIndex - 1
          : event.key === 'ArrowRight'
            ? expandedIndex + 1
            : expandedIndex
      if (next !== expandedIndex && next >= 0 && next < children.length) {
        event.preventDefault()
        focusSelected.current = true
        onSelect(next)
      }
      return
    }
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
    expandedIndex === null ? -1 : expandedIndex - windowStart
  const trackStyle = {
    '--carousel-columns': visibleItems
      .map((_, index) => {
        if (!hasExpandedItem) return 'minmax(0, 1fr)'
        return index === expandedVisibleIndex
          ? 'minmax(0, 2.35fr)'
          : 'minmax(var(--neighbor-width, 112px), .4fr)'
      })
      .join(' '),
  } as CSSProperties
  const progress = children.length
    ? ((windowStart + visibleItems.length) / children.length) * 100
    : 0

  return (
    <section
      ref={rootRef}
      className={`card-carousel${hasExpandedItem ? ' is-expanded' : ''}`}
      aria-label={label}
      aria-roledescription="carrossel"
      tabIndex={
        children.length > visibleCount || hasExpandedItem ? 0 : undefined
      }
      onKeyDown={handleKeyDown}
    >
      <div className="card-carousel__viewport">
        <div className="card-carousel__track" style={trackStyle}>
          {visibleItems.map((child, visibleIndex) => {
            const itemIndex = windowStart + visibleIndex
            return (
              <fieldset
                className="card-carousel__item"
                data-position={
                  hasExpandedItem
                    ? itemIndex === expandedIndex
                      ? 'active'
                      : itemIndex < expandedIndex
                        ? 'previous'
                        : 'next'
                    : undefined
                }
                key={itemLabels[itemIndex]}
                style={{ viewTransitionName: `${motionId}-item-${itemIndex}` }}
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

      <div
        className="card-carousel__footer"
        hidden={hasExpandedItem || children.length <= visibleCount}
      >
        <button
          className="card-carousel__arrow card-carousel__arrow--previous"
          type="button"
          onClick={showPrevious}
          aria-label="Ver itens anteriores"
          hidden={!hasPrevious}
        >
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <div className="card-carousel__position" aria-live="polite">
          <span className="sr-only">
            Itens {windowStart + 1} a {windowStart + visibleItems.length} de{' '}
            {children.length}
          </span>
          <span className="card-carousel__progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </span>
        </div>
        <button
          className="card-carousel__arrow card-carousel__arrow--next"
          type="button"
          onClick={showNext}
          aria-label="Ver próximos itens"
          hidden={!hasNext}
        >
          <ArrowRight aria-hidden="true" size={20} />
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {hasExpandedItem ? `Detalhes de ${itemLabels[expandedIndex]}` : ''}
      </span>
    </section>
  )
}
