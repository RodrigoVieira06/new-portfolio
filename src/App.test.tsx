import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
  })

  it('mostra as quatro etapas na primeira visita e entra direto no retorno', () => {
    jest.useFakeTimers()
    try {
      const firstVisit = render(<App />)
      expect(document.querySelector('.app')).toHaveAttribute(
        'data-opening-stage',
        'empty',
      )
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
      for (const stage of ['title', 'portrait', 'description']) {
        act(() => jest.advanceTimersByTime(1000))
        expect(document.querySelector('.app')).toHaveAttribute(
          'data-opening-stage',
          stage,
        )
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
      }
      act(() => jest.advanceTimersByTime(1000))
      expect(screen.getByRole('navigation')).toBeVisible()
      firstVisit.unmount()

      render(<App />)
      expect(screen.getByRole('navigation')).toBeVisible()
    } finally {
      jest.useRealTimers()
    }
  })

  it('apresenta a página e as ações imediatamente com redução de movimento', () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
    }))
    render(<App />)

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /rodrigo vieira lima/i }),
    ).toBeVisible()
    expect(
      screen.getByRole('link', { name: 'Ver trajetória' }),
    ).toHaveAttribute('href', '#experiencia')
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      'Sobre mim',
      'Experiência profissional',
      'Projetos',
      'Formação acadêmica',
      'Contato',
    ])
    expect(screen.queryByText(/CLT|disponível para/i)).not.toBeInTheDocument()
  })

  it('oferece um atalho de teclado para pular a navegação', async () => {
    localStorage.setItem('portfolio-opening-seen', '1')
    const user = userEvent.setup()
    render(<App />)

    await user.tab()
    const skip = screen.getByRole('link', { name: 'Pular para o conteúdo' })
    expect(skip).toHaveFocus()
    expect(skip).toHaveAttribute('href', '#conteudo')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
  })

  it('alterna o tema por um controle acessível', async () => {
    localStorage.setItem('portfolio-opening-seen', '1')
    const user = userEvent.setup()
    render(<App />)

    const themeButton = screen.getByRole('button', { name: /ativar tema/i })
    const initialTheme = document.documentElement.dataset.theme

    await user.click(themeButton)

    expect(document.documentElement.dataset.theme).not.toBe(initialTheme)
    expect(localStorage.getItem('theme')).toBe(
      document.documentElement.dataset.theme,
    )
    expect(themeButton).toHaveFocus()
  })
})
