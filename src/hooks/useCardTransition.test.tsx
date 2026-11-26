import { act, renderHook } from '@testing-library/react'
import { useAnimatedCardSelection } from './useCardTransition'

describe('transição de seleção dos cards', () => {
  afterEach(() => {
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: undefined,
    })
    document.documentElement.classList.remove('carousel-transition')
  })

  it('mantém a seleção funcional sem a API de transições', () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
    const { result } = renderHook(() => useAnimatedCardSelection())
    act(() => result.current[1](0))
    act(() => result.current[1]((current) => (current ?? 0) + 1))
    expect(result.current[0]).toBe(1)
  })

  it('troca imediatamente quando a pessoa prefere reduzir movimento', () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true })
    const start = jest.fn()
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: start,
    })
    const { result } = renderHook(() => useAnimatedCardSelection())
    act(() => result.current[1](2))
    expect(result.current[0]).toBe(2)
    expect(start).not.toHaveBeenCalled()
    expect(document.documentElement).not.toHaveClass('carousel-transition')
  })

  it('interrompe o efeito anterior e preserva a última escolha em cliques rápidos', () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
    const updates: (() => void)[] = []
    const skip = jest.fn()
    const start = jest.fn((update: () => void) => {
      updates.push(update)
      return {
        ready: Promise.resolve(),
        finished: new Promise<void>(() => {}),
        skipTransition: skip,
      }
    })
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: start,
    })
    const { result } = renderHook(() => useAnimatedCardSelection())
    act(() => {
      result.current[1](0)
      result.current[1](2)
    })
    expect(start).toHaveBeenCalledTimes(2)
    expect(skip).toHaveBeenCalledTimes(1)
    act(() => {
      for (const update of updates) update()
    })
    expect(result.current[0]).toBe(2)
  })
})
