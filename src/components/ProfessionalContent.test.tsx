import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Education } from './Education'
import { Experience } from './Experience'
import { Portfolio } from './Portfolio'

describe('Conteúdo profissional', () => {
  it('apresenta três empresas e revela a última sem navegação circular', async () => {
    const user = userEvent.setup()
    render(<Experience />)

    expect(screen.getByRole('heading', { name: 'Hitss Brasil' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Levva' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'QUAY' })).toBeVisible()
    expect(
      screen.queryByRole('heading', { name: 'Nasajon' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Logo da Hitss Brasil' }),
    ).toBeVisible()

    await user.click(
      screen.getByRole('button', {
        name: 'Ver detalhes da experiência na Hitss Brasil',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Ver próximos itens' }))
    expect(screen.getByRole('heading', { name: 'Nasajon' })).toBeVisible()
    expect(
      screen.queryByText(/estruturação e início da aplicação React/i),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Ver próximos itens' }),
    ).not.toBeInTheDocument()
  })

  it('expande e recolhe os detalhes confirmados de uma empresa', async () => {
    const user = userEvent.setup()
    render(<Experience />)

    const trigger = screen.getByRole('button', {
      name: 'Ver detalhes da experiência na Hitss Brasil',
    })
    const hitssCard = trigger.closest('article')
    const levvaCard = screen
      .getByRole('button', {
        name: 'Ver detalhes da experiência na Levva',
      })
      .closest('article')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText(/estruturação e início da aplicação React/i),
    ).not.toBeInTheDocument()

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(hitssCard).toHaveClass('is-expanded')
    expect(levvaCard).toHaveClass('is-minimized')
    expect(
      screen.getByText(/estruturação e início da aplicação React/i),
    ).toBeVisible()

    await user.click(
      screen.getByRole('button', {
        name: 'Ocultar detalhes da experiência na Hitss Brasil',
      }),
    )
    expect(hitssCard).not.toHaveClass('is-expanded')
    expect(levvaCard).not.toHaveClass('is-minimized')
    expect(
      screen.queryByText(/estruturação e início da aplicação React/i),
    ).not.toBeInTheDocument()
  })

  it('apresenta LIPCAT como projeto independente sem período', () => {
    render(<Portfolio />)

    expect(screen.getByRole('heading', { name: 'LIPCAT' })).toBeVisible()
    expect(screen.getByText('Projeto independente')).toBeVisible()
    expect(screen.queryByText(/mai\. 2024/i)).not.toBeInTheDocument()
  })

  it('apresenta a formação na FAETERJ-Rio e no IFRJ', () => {
    render(<Education />)

    expect(screen.getByRole('heading', { name: 'FAETERJ-Rio' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'IFRJ' })).toBeVisible()
    expect(
      screen.getByText('Técnico em Petróleo e Gás integrado ao ensino médio'),
    ).toBeVisible()
    expect(screen.getByText('2010 — 2016')).toBeVisible()
  })

  it('apresenta a progressão de carreira iniciada em qualidade de software', async () => {
    const user = userEvent.setup()
    render(<Experience />)

    await user.click(screen.getByRole('button', { name: 'Ver próximos itens' }))
    await user.click(
      screen.getByRole('button', {
        name: 'Ver detalhes da experiência na Nasajon',
      }),
    )

    expect(
      screen.getByText('Assistente de Testes e Qualidade de Software'),
    ).toBeVisible()
    expect(
      screen.getByText('Estagiário de Testes e Qualidade de Software'),
    ).toBeVisible()
    expect(
      screen.getByText(
        'Automação de testes em sistemas ERP com Python e Groovy.',
      ),
    ).toBeVisible()
  })
})
