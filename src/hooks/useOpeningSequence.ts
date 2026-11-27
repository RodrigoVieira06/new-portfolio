import { useEffect, useState } from 'react'

const openingStages = ['title', 'portrait', 'description', 'complete'] as const
export type OpeningStage = 'empty' | (typeof openingStages)[number]
const openingKey = 'portfolio-opening-seen'

export function useOpeningSequence(): OpeningStage {
  const [stage, setStage] = useState<OpeningStage>(() =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
    localStorage.getItem(openingKey)
      ? 'complete'
      : 'empty',
  )

  useEffect(() => {
    if (stage === 'complete') localStorage.setItem(openingKey, '1')
  }, [stage])

  useEffect(() => {
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (motionQuery?.matches || localStorage.getItem(openingKey)) return

    const timers = openingStages.map((next, index) =>
      window.setTimeout(() => setStage(next), (index + 1) * 1000),
    )
    const finishWithReducedMotion = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      for (const timer of timers) window.clearTimeout(timer)
      setStage('complete')
    }
    motionQuery?.addEventListener?.('change', finishWithReducedMotion)
    return () => {
      for (const timer of timers) window.clearTimeout(timer)
      motionQuery?.removeEventListener?.('change', finishWithReducedMotion)
    }
  }, [])

  return stage
}
