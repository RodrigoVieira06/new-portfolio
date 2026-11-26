import { type SetStateAction, useCallback, useState } from 'react'
import { flushSync } from 'react-dom'

let activeTransition: ViewTransition | undefined
let isUpdating = false
const pendingUpdates: (() => void)[] = []

export function runCardTransition(update: () => void) {
  if (isUpdating || typeof document === 'undefined') {
    update()
    return
  }

  const commit = () => {
    isUpdating = true
    try {
      const updates = pendingUpdates.splice(0)
      flushSync(() => {
        for (const apply of updates) apply()
      })
    } finally {
      isUpdating = false
    }
  }

  pendingUpdates.push(update)
  activeTransition?.skipTransition()
  if (
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
    typeof document.startViewTransition !== 'function'
  ) {
    commit()
    return
  }

  document.documentElement.classList.add('carousel-transition')
  const transition = document.startViewTransition(commit)
  activeTransition = transition
  // A rapid second selection can intentionally skip a pending snapshot.
  void transition.ready.catch(() => {})
  void transition.finished
    .finally(() => {
      if (activeTransition === transition) {
        activeTransition = undefined
        document.documentElement.classList.remove('carousel-transition')
      }
    })
    .catch(() => {})
}

export function useAnimatedCardSelection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const select = useCallback((next: SetStateAction<number | null>) => {
    runCardTransition(() => setSelectedIndex(next))
  }, [])
  return [selectedIndex, select] as const
}
