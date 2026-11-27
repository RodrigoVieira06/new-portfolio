import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { experiences, projects } from '../data/portfolio'
import { About } from './About'
import { Education } from './Education'
import { Experience } from './Experience'
import { Portfolio } from './Portfolio'

describe('Conteúdo profissional', () => {
  it('abre e recolhe a lista de outras tecnologias sem mover o foco', async () => {
    const user = userEvent.setup()
    render(<About />)

    const toggle = screen.getByText('Outras tecnologias')
    const technology = screen.getByText('Zustand')
    expect(technology).not.toBeVisible()

    await user.click(toggle)
    expect(technology).toBeVisible()
    await user.click(toggle)
    expect(technology).not.toBeVisible()
    expect(toggle).toHaveFocus()
  })

  it('explica a progressão de testes para frontend e as responsabilidades atuais', () => {
    render(<About />)
    expect(
      screen.getByText(/Comecei em tecnologia em 2019, automatizando testes/),
    ).toBeVisible()
    expect(
      screen.getByText(/Em 2022, passei a desenvolver interfaces/),
    ).toBeVisible()
    expect(
      screen.getByText(
        /Na Hitss Brasil, acompanhei um sistema de gestão de redes/,
      ),
    ).toBeVisible()
    expect(
      screen.getByText(
        /orientei desenvolvedores juniores e conduzi apresentações técnicas/,
      ),
    ).toBeVisible()
    expect(
      screen.queryByText(
        /altamente qualificado|sempre atualizado|busco oportunidades/i,
      ),
    ).not.toBeInTheDocument()
  })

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
    expect(
      screen.queryByRole('button', { name: 'Ver próximos itens' }),
    ).not.toBeInTheDocument()
    for (const company of ['Levva', 'QUAY', 'Nasajon']) {
      await user.click(
        screen.getByRole('button', {
          name: `Ver detalhes da experiência na ${company}`,
        }),
      )
    }
    expect(screen.getByRole('heading', { name: 'Nasajon' })).toBeVisible()
    expect(
      screen.queryByRole('heading', { name: 'Hitss Brasil' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Levva' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'QUAY' })).toBeVisible()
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
      screen.queryByText(/Estruturei as microaplicações React/i),
    ).not.toBeInTheDocument()

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(hitssCard).toHaveClass('is-expanded')
    expect(levvaCard).toHaveClass('is-minimized')
    expect(
      screen.getByText(/Estruturei as microaplicações React/i),
    ).toBeVisible()

    await user.click(
      screen.getByRole('button', {
        name: 'Ocultar detalhes da experiência na Hitss Brasil',
      }),
    )
    expect(hitssCard).not.toHaveClass('is-expanded')
    expect(levvaCard).not.toHaveClass('is-minimized')
    expect(
      screen.queryByText(/Estruturei as microaplicações React/i),
    ).not.toBeInTheDocument()
  })

  it('mostra a seleção principal de tecnologias antes de expandir e evita repetições nos detalhes', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    for (const project of projects) {
      const title = screen.getByRole('heading', { name: project.name })
      const article = title.closest('article')
      if (!article) throw new Error('Card de projeto não encontrado')
      const card = within(article)
      expect(card.queryByText(/^0[1-9]$/)).not.toBeInTheDocument()
      const stack = card.getByRole('list', {
        name: `Tecnologias principais do projeto ${project.name}`,
      })
      expect(
        within(stack)
          .getAllByRole('listitem')
          .map((item) => item.getAttribute('aria-label')),
      ).toEqual(project.primaryTechnologies)
      expect(stack).toBeVisible()
      expect(project.primaryTechnologies).toHaveLength(3)
      expect(
        project.primaryTechnologies.every((technology) =>
          project.technologies.includes(technology),
        ),
      ).toBe(true)
      await user.click(
        card.getByRole('button', {
          name: `Ver detalhes do projeto ${project.name}`,
        }),
      )
      expect(stack).toBeVisible()
      expect(
        card.getByRole('heading', { name: 'Outras tecnologias' }),
      ).toBeVisible()
      for (const technology of project.primaryTechnologies)
        expect(
          card.getAllByRole('listitem', { name: technology }),
        ).toHaveLength(1)
      const remaining = project.technologies.filter(
        (technology) => !project.primaryTechnologies.includes(technology),
      )
      for (const technology of remaining)
        expect(card.getByText(technology)).toBeVisible()
      await user.click(
        card.getByRole('button', {
          name: `Ocultar detalhes do projeto ${project.name}`,
        }),
      )
      expect(stack).toBeVisible()
    }
  })

  it('mantém as tecnologias principais visíveis nas experiências recolhidas e expandidas', async () => {
    const user = userEvent.setup()
    render(<Experience />)
    for (const experience of experiences) {
      if (!screen.queryByRole('heading', { name: experience.company })) {
        await user.click(
          screen.getByRole('button', { name: 'Ver próximos itens' }),
        )
      }
      const article = screen
        .getByRole('heading', { name: experience.company })
        .closest('article')
      if (!article) throw new Error('Experiência não encontrada')
      const card = within(article)
      expect(card.queryByText(/^0[1-9]$/)).not.toBeInTheDocument()
      const technologies = card.getByRole('list', {
        name: `Tecnologias principais da experiência na ${experience.company}`,
      })
      expect(technologies).toBeVisible()
      expect(card.getByText(experience.summary)).toBeVisible()
      expect(
        within(technologies)
          .getAllByRole('listitem')
          .map((item) => item.textContent),
      ).toEqual(experience.primaryTechnologies)
      await user.click(
        card.getByRole('button', {
          name: `Ver detalhes da experiência na ${experience.company}`,
        }),
      )
      expect(technologies).toBeVisible()
      expect(card.getByText(experience.summary)).toBeVisible()
      await user.click(
        card.getByRole('button', {
          name: `Ocultar detalhes da experiência na ${experience.company}`,
        }),
      )
      expect(technologies).toBeVisible()
    }
  })

  it('mostra o site do Wpp Discreto no resumo e mantém o código nos detalhes', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const article = screen
      .getByRole('heading', { name: 'Wpp Discreto' })
      .closest('article')
    if (!article) throw new Error('Projeto não encontrado')
    const card = within(article)
    const link = card.getByRole('link', {
      name: 'Acessar site do Wpp Discreto',
    })
    expect(link).toHaveAttribute('href', 'https://wpp-discreto.vercel.app/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
    expect(
      card.queryByRole('link', { name: 'Ver código no GitHub' }),
    ).not.toBeInTheDocument()
    await user.click(
      card.getByRole('button', {
        name: 'Ver detalhes do projeto Wpp Discreto',
      }),
    )
    expect(link).toBeVisible()
    expect(
      card.getByRole('link', { name: 'Ver código no GitHub' }),
    ).toHaveAttribute('href', 'https://github.com/RodrigoVieira06/wpp-discreto')
  })

  it('oferece acesso ao site em produção do LIPCAT sem divulgar código', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const article = screen
      .getByRole('heading', { name: 'LIPCAT' })
      .closest('article')
    if (!article) throw new Error('Projeto não encontrado')
    const card = within(article)
    const link = card.getByRole('link', { name: 'Acessar site do LIPCAT' })
    expect(link).toBeVisible()
    expect(link).toHaveAttribute('href', 'https://www.lipcat.com.br/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
    await user.click(
      card.getByRole('button', { name: 'Ver detalhes do projeto LIPCAT' }),
    )
    expect(link).toBeVisible()
    expect(card.getAllByRole('link')).toHaveLength(1)
    expect(
      card.queryByRole('link', { name: /código|github/i }),
    ).not.toBeInTheDocument()
  })

  it('apresenta LIPCAT como projeto freelance de um laboratório da UFRJ sem período', () => {
    render(<Portfolio />)

    expect(screen.getByRole('heading', { name: 'LIPCAT' })).toBeVisible()
    expect(screen.getByText('Projeto freelance')).toBeVisible()
    expect(
      screen.getByText(/LIPCAT, laboratório de análises da UFRJ/),
    ).toBeVisible()
    expect(screen.getAllByText('Projeto independente')).toHaveLength(1)
    expect(screen.queryByText(/mai\. 2024/i)).not.toBeInTheDocument()
  })

  it('revela recursos do Wpp Discreto e alterna a expansão entre projetos pelo teclado', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    expect(
      screen.getByText(/Criei uma extensão para o WhatsApp Web/),
    ).toBeVisible()
    const trigger = screen.getByRole('button', {
      name: 'Ver detalhes do projeto Wpp Discreto',
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    trigger.focus()
    await user.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(
      document.getElementById(trigger.getAttribute('aria-controls') ?? ''),
    ).toBeVisible()
    expect(
      screen.getByRole('listitem', { name: 'Chrome Extensions / Manifest V3' }),
    ).toBeVisible()
    expect(screen.getByText(/não criptografa o conteúdo/)).toBeVisible()
    expect(
      within(trigger.closest('article') as HTMLElement).getByRole('link', {
        name: 'Ver código no GitHub',
      }),
    ).toHaveAttribute('href', 'https://github.com/RodrigoVieira06/wpp-discreto')
    const lipcat = screen.getByRole('button', {
      name: 'Ver detalhes do projeto LIPCAT',
    })
    expect(lipcat.closest('article')).toHaveClass('is-minimized')
    await user.click(lipcat)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      within(trigger.closest('article') as HTMLElement).queryByRole('link', {
        name: 'Ver código no GitHub',
      }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText(
        'Defini o layout do site público e das telas do sistema interno.',
      ),
    ).toBeVisible()
    await user.keyboard(' ')
    expect(lipcat).toHaveAttribute('aria-expanded', 'false')
    expect(trigger.closest('article')).not.toHaveClass('is-minimized')
  })

  it('navega entre projetos no mobile e recolhe os detalhes ao mudar de card', async () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(max-width: 760px)',
    }))
    const user = userEvent.setup()
    render(<Portfolio />)
    await user.click(
      screen.getByRole('button', {
        name: 'Ver detalhes do projeto Wpp Discreto',
      }),
    )
    const carousel = screen.getByRole('region', {
      name: 'Projetos',
    })
    carousel.focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('heading', { name: 'LIPCAT' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Wpp Discreto' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Meu Dinheiro' })).toBeVisible()
    expect(
      screen.queryByRole('button', { name: 'Ver próximos itens' }),
    ).not.toBeInTheDocument()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(
      screen.getByRole('button', {
        name: 'Ocultar detalhes do projeto Meu Dinheiro',
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.queryByRole('heading', { name: 'Wpp Discreto' }),
    ).not.toBeInTheDocument()
    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    await user.click(
      screen.getByRole('button', {
        name: 'Ocultar detalhes do projeto Wpp Discreto',
      }),
    )
    expect(
      screen.getByRole('button', {
        name: 'Ver detalhes do projeto Wpp Discreto',
      }),
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.getByRole('button', { name: 'Ver próximos itens' }),
    ).toBeVisible()
    window.matchMedia = jest.fn().mockReturnValue({ matches: false })
  })

  it('apresenta o TCC com acesso ao código antes de expandir e detalha a implementação', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const title = screen.getByRole('heading', { name: 'Meu Dinheiro' })
    const card = title.closest('article')
    if (!card) throw new Error('Card do TCC não encontrado')
    const study = within(card)
    expect(
      study.getByRole('img', { name: 'Logo do projeto Meu Dinheiro' }),
    ).toHaveAttribute('width', '393')
    expect(study.getByText('TCC / 2022')).toBeVisible()
    expect(
      study.getByText('Código público · Sem versão em produção'),
    ).toBeVisible()
    const repository = study.getByRole('link', {
      name: 'Ver código no GitHub',
    })
    expect(repository).toHaveAttribute(
      'href',
      'https://github.com/RodrigoVieira06/projeto-controle-financeiro',
    )
    expect(repository).toHaveAttribute('target', '_blank')
    expect(repository).toHaveAttribute('rel', 'noreferrer')
    expect(
      study.queryByRole('heading', { name: 'Decisões técnicas' }),
    ).not.toBeInTheDocument()
    await user.click(
      study.getByRole('button', {
        name: 'Ver detalhes do projeto Meu Dinheiro',
      }),
    )
    expect(study.getByText(/Criei o Meu Dinheiro como TCC/)).toBeVisible()
    expect(
      study.getByRole('img', { name: /Painel do Meu Dinheiro/ }),
    ).toHaveAttribute('loading', 'lazy')
    expect(study.getByText(/FAETERJ-Rio, em 2022/)).toBeVisible()
    expect(study.getByText('Flutter Modular')).toBeVisible()
    expect(
      study.getByRole('heading', { name: 'Recursos implementados' }),
    ).toBeVisible()
    const files = study.getByText('Arquivos no GitHub')
    expect(files.closest('details')).not.toHaveAttribute('open')
    await user.click(files)
    expect(files.closest('details')).toHaveAttribute('open')
    expect(
      study.getByRole('link', { name: /Rotas e módulos/ }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('/lib/core/module/app_module.dart'),
    )
    expect(
      study.getByRole('link', { name: /Cálculos do painel/ }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('/lib/screens/home/stores/visaogeral_store.dart'),
    )
    expect(
      study.getByRole('link', { name: /Persistência de movimentações/ }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('/lib/services/movimentacoes_service.dart'),
    )
    expect(study.getAllByRole('link')).toHaveLength(4)
    await user.click(
      study.getByRole('button', {
        name: 'Ocultar detalhes do projeto Meu Dinheiro',
      }),
    )
    expect(repository).toBeVisible()
    expect(
      study.queryByText(/Criei o Meu Dinheiro como TCC/),
    ).not.toBeInTheDocument()
    expect(study.getAllByRole('link')).toHaveLength(1)
  })

  it('apresenta a formação na FAETERJ-Rio e no IFRJ', () => {
    render(<Education />)

    expect(screen.getByRole('heading', { name: 'FAETERJ-Rio' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'IFRJ' })).toBeVisible()
    expect(
      screen.getByText('Técnico em Petróleo e Gás integrado ao ensino médio'),
    ).toBeVisible()
    expect(
      screen.getByText('Graduação em Análise e Desenvolvimento de Sistemas'),
    ).toBeVisible()
    expect(screen.getByText('2010 — 2016')).toBeVisible()
    expect(screen.queryByText(/^0[12]$/)).not.toBeInTheDocument()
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
        'Automatizei testes de sistemas ERP com Python e Groovy.',
      ),
    ).toBeVisible()
  })
})
