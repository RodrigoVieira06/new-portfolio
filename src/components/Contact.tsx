import { Mail, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useContactForm } from '../hooks/useContactForm'
import { SectionHeading } from './SectionHeading'
import { BrandIcon } from './ui/brand-icon'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
export function Contact() {
  const {
    register,
    formState: { errors },
    onSubmit,
    sent,
  } = useContactForm()
  return (
    <section className="section contact" id="contato">
      <SectionHeading title="Contato" />
      <div className="contact__layout">
        <div className="text-backdrop">
          <p className="lead">
            Fale comigo por e-mail ou telefone. No GitHub, você encontra o
            código dos meus projetos públicos.
          </p>
          <div className="contact__links">
            <a href="mailto:rodrigovlima06@gmail.com">
              <Mail size={19} /> rodrigovlima06@gmail.com
            </a>
            <a href="tel:+5521990012455">
              <Phone size={19} /> (21) 99001-2455
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <BrandIcon name="github" /> github.com/RodrigoVieira06
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <BrandIcon name="linkedin" /> linkedin.com/in/rodrigovieira12
            </a>
          </div>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="contact-name">
            Seu nome
            <Input
              {...register('name')}
              id="contact-name"
              aria-invalid={!!errors.name}
              placeholder="Nome e sobrenome"
            />
          </label>
          {errors.name && <p className="field-error">{errors.name.message}</p>}
          <label htmlFor="contact-email">
            Seu e-mail
            <Input
              {...register('email')}
              id="contact-email"
              aria-invalid={!!errors.email}
              placeholder="voce@exemplo.com"
            />
          </label>
          {errors.email && (
            <p className="field-error">{errors.email.message}</p>
          )}
          <label htmlFor="contact-message">
            Sua mensagem
            <Textarea
              {...register('message')}
              id="contact-message"
              aria-invalid={!!errors.message}
              placeholder="Escreva sua mensagem."
              rows={4}
            />
          </label>
          {errors.message && (
            <p className="field-error">{errors.message.message}</p>
          )}
          <p className="contact__form-note text-backdrop">
            O formulário prepara um e-mail no seu aplicativo. Você revisa a
            mensagem antes de enviar.
          </p>
          <Button type="submit">
            Preparar e-mail <Send size={17} />
          </Button>
          {sent && (
            <p className="success-message" role="status">
              Conclua o envio no seu aplicativo de e-mail. Se ele não abrir,
              escreva para rodrigovlima06@gmail.com.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
