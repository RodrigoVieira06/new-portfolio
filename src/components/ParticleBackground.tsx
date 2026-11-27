import type { CSSProperties } from 'react'

type Particle = {
  size: string
  x: string
  y: string
}

const particles: Particle[] = [
  { x: '8%', y: '14%', size: '9px' },
  { x: '24%', y: '68%', size: '5px' },
  { x: '42%', y: '28%', size: '12px' },
  { x: '62%', y: '76%', size: '7px' },
  { x: '81%', y: '19%', size: '6px' },
  { x: '93%', y: '56%', size: '11px' },
  { x: '16%', y: '42%', size: '4px' },
  { x: '53%', y: '54%', size: '8px' },
  { x: '72%', y: '8%', size: '5px' },
  { x: '4%', y: '84%', size: '6px' },
  { x: '31%', y: '7%', size: '4px' },
  { x: '37%', y: '88%', size: '10px' },
  { x: '57%', y: '12%', size: '5px' },
  { x: '68%', y: '39%', size: '9px' },
  { x: '88%', y: '82%', size: '4px' },
  { x: '12%', y: '26%', size: '7px' },
  { x: '47%', y: '67%', size: '6px' },
  { x: '78%', y: '63%', size: '8px' },
  { x: '98%', y: '34%', size: '5px' },
  { x: '21%', y: '53%', size: '4px' },
  { x: '59%', y: '91%', size: '7px' },
]

export function ParticleBackground() {
  return (
    <div className="particle-background" aria-hidden="true">
      {particles.map((particle) => {
        const style = {
          '--particle-size': particle.size,
          '--particle-x': particle.x,
          '--particle-y': particle.y,
        } as CSSProperties

        return <span className="particle" key={particle.x} style={style} />
      })}
    </div>
  )
}
