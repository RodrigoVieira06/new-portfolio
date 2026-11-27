import { fireEvent, render, screen } from '@testing-library/react'
import { contactSchema } from '../hooks/useContactForm'
import { Contact } from './Contact'

describe('Contact', () => {
  it('linka o número de contato no WhatsApp com o ícone da marca', () => {
    render(<Contact />)

    const whatsapp = screen.getByRole('link', {
      name: '(21) 99001-2455 no WhatsApp',
    })
    expect(whatsapp).toHaveAttribute('href', 'https://wa.me/5521990012455')
    expect(whatsapp).toHaveTextContent(/^\(21\) 99001-2455$/)
    expect(
      whatsapp.querySelector('[data-brand="whatsapp"]'),
    ).toBeInTheDocument()
  })

  it('oferece LinkedIn e GitHub com os ícones de cada marca', () => {
    render(<Contact />)
    const linkedin = screen.getByRole('link', { name: /linkedin.com/i })
    expect(linkedin).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/rodrigovieira12/',
    )
    expect(linkedin.querySelector('[data-brand="linkedin"]')).not.toBeNull()
    const github = screen.getByRole('link', { name: /github.com/i })
    expect(github.querySelector('[data-brand="github"]')).not.toBeNull()
  })

  it('explica que a mensagem precisa ser enviada pelo aplicativo de e-mail', () => {
    render(<Contact />)
    expect(
      screen.getByText(/O formulário prepara um e-mail no seu aplicativo/),
    ).toBeVisible()
    expect(
      screen.getByRole('button', { name: 'Preparar e-mail' }),
    ).toBeVisible()
    expect(
      screen.queryByText(/mensagem enviada|e-mail foi aberto/i),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'rodrigovlima06@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:rodrigovlima06@gmail.com')
  })

  it('aceita os limites de tamanho descritos nas mensagens de validação', () => {
    const contact = {
      name: 'Lu',
      email: 'lu@exemplo.com',
      message: 'Olá, tudo?',
    }
    expect(contactSchema.safeParse(contact).success).toBe(true)
    expect(contactSchema.safeParse({ ...contact, name: 'L' }).success).toBe(
      false,
    )
    expect(
      contactSchema.safeParse({ ...contact, message: 'Olá' }).success,
    ).toBe(false)
  })

  it('mostra erros quando o formulário é enviado vazio', async () => {
    render(<Contact />)
    fireEvent.click(screen.getByRole('button', { name: /preparar e-mail/i }))
    expect(
      await screen.findByText('Informe um nome com pelo menos 2 caracteres.'),
    ).toBeInTheDocument()
    const email = screen.getByRole('textbox', { name: 'Seu e-mail' })
    expect(email).toHaveAttribute('type', 'email')
    expect(email).toHaveAttribute('autocomplete', 'email')
    expect(email).toHaveAccessibleDescription('Digite um e-mail válido.')
    expect(
      screen.getByText('Escreva uma mensagem com pelo menos 10 caracteres.'),
    ).toBeInTheDocument()
  })
})
