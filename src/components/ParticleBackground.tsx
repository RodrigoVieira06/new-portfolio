import { type CSSProperties, useEffect, useRef } from 'react'

const layers = [
  {
    name: 'far',
    particles: [
      [7, 17, 12],
      [19, 35, 8],
      [30, 12, 8],
      [39, 62, 13],
      [48, 85, 10],
      [55, 24, 9],
      [65, 12, 7],
      [72, 70, 10],
      [81, 43, 12],
      [92, 23, 9],
      [94, 79, 14],
      [14, 90, 7],
    ],
  },
  {
    name: 'near',
    particles: [
      [11, 57, 15],
      [33, 77, 12],
      [38, 23, 17],
      [68, 35, 10],
      [83, 16, 16],
      [90, 61, 14],
      [59, 91, 12],
    ],
  },
]

export function ParticleBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const background = backgroundRef.current
    if (!background) return

    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let frame: number | undefined

    const paint = () => {
      frame = undefined
      const position = Math.max(0, window.scrollY) / window.innerHeight
      background.style.setProperty(
        '--particle-drift-x',
        `${Math.sin(position * 1.25) * 17}px`,
      )
      background.style.setProperty(
        '--particle-drift-y',
        `${Math.sin(position * 0.9) * -54}px`,
      )
    }

    const schedulePaint = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(paint)
    }

    const disconnect = () => {
      window.removeEventListener('scroll', schedulePaint)
      window.removeEventListener('resize', schedulePaint)
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame)
        frame = undefined
      }
    }

    const syncMotion = () => {
      if (motion?.matches) {
        disconnect()
        background.style.removeProperty('--particle-drift-x')
        background.style.removeProperty('--particle-drift-y')
      } else {
        window.addEventListener('scroll', schedulePaint, { passive: true })
        window.addEventListener('resize', schedulePaint)
        schedulePaint()
      }
    }

    syncMotion()
    motion?.addEventListener?.('change', syncMotion)
    return () => {
      disconnect()
      motion?.removeEventListener?.('change', syncMotion)
    }
  }, [])

  return (
    <div className="particle-background" ref={backgroundRef} aria-hidden="true">
      {layers.map(({ name, particles }) => (
        <div className={`particle-layer particle-layer--${name}`} key={name}>
          {particles.map(([x, y, size]) => (
            <span
              className="particle"
              key={x}
              style={
                {
                  '--particle-x': `${x}%`,
                  '--particle-y': `${y}%`,
                  '--particle-size': `${size}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </div>
  )
}
