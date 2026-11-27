import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CardCarousel } from './card-carousel'

describe('CardCarousel', () => {
  it('mostra até três cards e encerra a navegação no último grupo', async () => {
    const user = userEvent.setup()
    render(
      <CardCarousel
        label="Empresas"
        itemLabels={['Primeira', 'Segunda', 'Terceira', 'Quarta']}
      >
        {[
          <article key="first">Primeiro card</article>,
          <article key="second">Segundo card</article>,
          <article key="third">Terceiro card</article>,
          <article key="fourth">Quarto card</article>,
        ]}
      </CardCarousel>,
    )

    expect(screen.getByText('Primeiro card')).toBeVisible()
    expect(screen.getByText('Terceiro card')).toBeVisible()
    expect(screen.queryByText('Quarto card')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Ver itens anteriores' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Ver próximos itens' }))

    expect(screen.queryByText('Primeiro card')).not.toBeInTheDocument()
    expect(screen.getByText('Quarto card')).toBeVisible()
    expect(
      screen.getByRole('button', { name: 'Ver itens anteriores' }),
    ).toHaveFocus()
    expect(
      screen.queryByRole('button', { name: 'Ver próximos itens' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Ver itens anteriores' }),
    ).toBeVisible()
  })

  it('permite navegar pelas setas do teclado sem criar um ciclo', async () => {
    const user = userEvent.setup()
    render(
      <CardCarousel
        label="Empresas"
        itemLabels={['Primeira', 'Segunda', 'Terceira', 'Quarta']}
      >
        {[
          <article key="first">Primeiro card</article>,
          <article key="second">Segundo card</article>,
          <article key="third">Terceiro card</article>,
          <article key="fourth">Quarto card</article>,
        ]}
      </CardCarousel>,
    )

    const carousel = screen.getByRole('region', { name: 'Empresas' })
    carousel.focus()
    await user.keyboard('{ArrowRight}{ArrowRight}')

    expect(screen.getByText('Quarto card')).toBeVisible()
    expect(screen.queryByText('Primeiro card')).not.toBeInTheDocument()

    await user.keyboard('{ArrowLeft}')
    expect(screen.getByText('Primeiro card')).toBeVisible()
  })
})
