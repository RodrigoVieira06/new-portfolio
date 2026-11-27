import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo/logo-rv.png'
import monochromeLogo from '../assets/logo/logo-rv-monochrome.png'
import { Button } from './ui/button'

const links = [
  ['Sobre', '#sobre'],
  ['Experiência', '#experiencia'],
  ['Projetos', '#portfolio'],
  ['Formação', '#formacao'],
  ['Contato', '#contato'],
]
type HeaderProps = {
  theme: 'light' | 'dark'
  onThemeToggle: () => void
}

export function Header({ theme, onThemeToggle }: HeaderProps) {
  const [activeHref, setActiveHref] = useState<string>()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const mobile = window.matchMedia?.('(max-width: 760px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) setMenuOpen(false)
    }
    mobile?.addEventListener?.('change', closeOnDesktop)
    return () => mobile?.removeEventListener?.('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const closeOnNavigation = () => setMenuOpen(false)

    document.addEventListener('keydown', dismiss)
    window.addEventListener('hashchange', closeOnNavigation)
    return () => {
      document.removeEventListener('keydown', dismiss)
      window.removeEventListener('hashchange', closeOnNavigation)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const activeSection = entries.find((entry) => entry.isIntersecting)
        if (activeSection) setActiveHref(`#${activeSection.target.id}`)
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )

    const sections = ['#inicio', ...links.map(([, href]) => href)]
      .map((href) => document.querySelector(href))
      .filter((section): section is HTMLElement => section !== null)

    sections.forEach((section) => {
      observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="header">
      <div className="header__content">
        <a className="brand" href="#inicio" aria-label="Página inicial">
          <img
            className="brand__logo"
            src={theme === 'dark' ? monochromeLogo : logo}
            alt=""
            width="866"
            height="994"
            data-theme-variant={theme}
          />
        </a>
        <div className="header__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onThemeToggle}
            aria-label={
              theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
            }
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Button asChild variant="outline">
            <a href="#contato">Entrar em contato</a>
          </Button>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="navegacao-principal"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav
          id="navegacao-principal"
          className={menuOpen ? 'is-open' : undefined}
          aria-label="Navegação principal"
        >
          {links.map(([label, href]) => (
            <a
              href={href}
              key={href}
              className={activeHref === href ? 'is-active' : undefined}
              aria-current={activeHref === href ? 'location' : undefined}
              onClick={() => {
                if (!menuOpen) return
                setMenuOpen(false)
                const section = document.querySelector<HTMLElement>(href)
                section?.setAttribute('tabindex', '-1')
                section?.focus({ preventScroll: true })
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
