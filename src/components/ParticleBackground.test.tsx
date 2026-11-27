import { act, fireEvent, render } from '@testing-library/react'
import { ParticleBackground } from './ParticleBackground'

describe('ParticleBackground', () => {
  const setScroll = (value: number) => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value })
  }
  const originalMatchMedia = window.matchMedia

  beforeEach(() => {
    jest.useFakeTimers()
    setScroll(0)
  })

  afterEach(() => {
    setScroll(0)
    window.matchMedia = originalMatchMedia
    jest.useRealTimers()
  })

  it('mantém o fundo decorativo e atualiza sua posição durante a rolagem', () => {
    const { container } = render(<ParticleBackground />)
    const background = container.firstElementChild as HTMLElement
    expect(background).toHaveAttribute('aria-hidden', 'true')

    act(() => jest.runOnlyPendingTimers())
    expect(background.style.getPropertyValue('--particle-drift-y')).toBe('0px')

    setScroll(window.innerHeight)
    fireEvent.scroll(window)
    act(() => jest.runOnlyPendingTimers())
    expect(
      Number.parseFloat(
        background.style.getPropertyValue('--particle-drift-y'),
      ),
    ).toBeLessThan(0)
  })

  it('cancela o movimento quando a preferência por redução muda', () => {
    let reduced = false
    const addEventListener = jest.fn()
    window.matchMedia = jest.fn().mockReturnValue({
      get matches() {
        return reduced
      },
      addEventListener,
      removeEventListener: jest.fn(),
    })

    setScroll(window.innerHeight)
    const { container } = render(<ParticleBackground />)
    const background = container.firstElementChild as HTMLElement
    act(() => jest.runOnlyPendingTimers())
    expect(background.style.getPropertyValue('--particle-drift-y')).not.toBe('')

    reduced = true
    act(() => addEventListener.mock.calls[0][1]())
    fireEvent.scroll(window)
    act(() => jest.runOnlyPendingTimers())
    expect(background.style.getPropertyValue('--particle-drift-y')).toBe('')
  })
})
