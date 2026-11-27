import { Mail, Send } from 'lucide-react'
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
          <div className="contact__links">
            <a href="mailto:rodrigovlima06@gmail.com">
              <Mail size={19} /> rodrigovlima06@gmail.com
            </a>
            <a
              href={profile.links.whatsapp}
              aria-label="(21) 99001-2455 no WhatsApp"
              target="_blank"
              rel="noreferrer"
            >
              <BrandIcon name="whatsapp" /> (21) 99001-2455
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <BrandIcon name="github" /> github.com/RodrigoVieira06
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <BrandIcon name="linkedin" /> linkedin.com/in/rodrigovieira12
            </a>
          </div>
        </div>
        <form className="text-backdrop" onSubmit={onSubmit} noValidate>
          <label htmlFor="contact-name">
            Seu nome
            <Input
              {...register('name')}
              id="contact-name"
              required
              autoComplete="name"
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={!!errors.name}
            />
          </label>
          {errors.name && (
            <p className="field-error" id="contact-name-error">
              {errors.name.message}
            </p>
          )}
          <label htmlFor="contact-email">
            Seu e-mail
            <Input
              {...register('email')}
              id="contact-email"
              required
              type="email"
              autoComplete="email"
              aria-describedby={
                errors.email ? 'contact-email-error' : undefined
              }
              aria-invalid={!!errors.email}
            />
          </label>
          {errors.email && (
            <p className="field-error" id="contact-email-error">
              {errors.email.message}
            </p>
          )}
          <label htmlFor="contact-message">
            Sua mensagem
            <Textarea
              {...register('message')}
              id="contact-message"
              required
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              aria-invalid={!!errors.message}
              rows={4}
            />
          </label>
          {errors.message && (
            <p className="field-error" id="contact-message-error">
              {errors.message.message}
            </p>
          )}
          <p className="contact__form-note text-backdrop">
            O formulário prepara um e-mail no seu aplicativo. Você revisa a
            mensagem antes de enviar.
          </p>
          <Button type="submit">
            Preparar e-mail <Send size={17} />
          </Button>
          <p className="contact__status" role="status">
            {sent &&
              'Conclua o envio no seu aplicativo de e-mail. Se ele não abrir, entre em contato pelo e-mail da seção.'}
          </p>
        </form>
      </div>
    </section>
  )
}
