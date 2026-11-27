import { useLayoutEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ParticleBackground } from './components/ParticleBackground'
import { Portfolio } from './components/Portfolio'
import { useOpeningSequence } from './hooks/useOpeningSequence'
export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const stage = useOpeningSequence()
  const isOpening = stage !== 'complete'

  return (
    <div
      className={isOpening ? 'app app--opening' : 'app'}
      data-opening-stage={stage}
    >
      <ParticleBackground />
      {!isOpening && (
        <>
          <a className="skip-link" href="#conteudo">
            Pular para o conteúdo
          </a>
          <Header
            theme={theme}
            onThemeToggle={() => {
              document.documentElement.classList.add('animate-theme')
              setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
            }}
          />
        </>
      )}
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        {!isOpening && (
          <>
            <About />
            <Experience />
            <Portfolio />
            <Education />
            <Contact />
          </>
        )}
      </main>
      {!isOpening && (
        <footer className="text-backdrop">
          <span>© {new Date().getFullYear()} Rodrigo Vieira Lima</span>
          <span>React · TypeScript · SCSS</span>
        </footer>
      )}
    </div>
  )
}
