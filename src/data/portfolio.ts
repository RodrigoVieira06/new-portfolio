import faeterjLogo from '../assets/education/faeterj.jpg'
import ifrjLogo from '../assets/education/ifrj.png'
import hitssLogo from '../assets/experience/hitss.png'
import levvaLogo from '../assets/experience/levva.png'
import nasajonLogo from '../assets/experience/nasajon.png'
import quayLogo from '../assets/experience/quay.png'
import lipcatLogo from '../assets/projects/lipcat.png'

export type Experience = {
  company: string
  role: string
  period: string
  summary: string
  highlights: string[]
  previousRoles?: {
    role: string
    period: string
    summary: string
  }[]
  image: string
  imageWidth: number
  imageHeight: number
}

export type Project = {
  name: string
  context: string
  summary: string
  highlights: string[]
  image: string
  imageWidth: number
  imageHeight: number
}

export type Education = {
  institution: string
  course: string
  period?: string
  image: string
  imageWidth: number
  imageHeight: number
}

export type Skill = { name: string; category: string; iconUrl: string }

export const experiences: Experience[] = [
  {
    company: 'Hitss Brasil',
    role: 'Desenvolvedor Frontend Sênior',
    period: 'fev. 2025 — atual',
    image: hitssLogo,
    imageWidth: 976,
    imageHeight: 976,
    summary:
      'Construção e evolução do frontend de um sistema de gestão de redes para a Claro, com arquitetura multirepo e de microfrontends.',
    highlights: [
      'Estruturação e início da aplicação React em arquitetura multirepo e de microfrontends com Vite Module Federation.',
      'Criação do boilerplate e definição dos padrões das microaplicações com React Router, Zustand, React Hook Form, Zod, Axios, Jest e React Testing Library.',
      'Integrações com BFFs em NestJS e FastAPI e participação na implementação da arquitetura do frontend.',
      'Orientação de desenvolvedores juniores, apresentações técnicas e demonstrações da solução para desenvolvedores e stakeholders.',
      'Criação de biblioteca interna de componentes com React, Rspack e Storybook, publicada como pacote NPM em um Nexus privado.',
      'Participação na evolução do produto desde a concepção até a utilização em produção pelo cliente.',
    ],
  },
  {
    company: 'Levva',
    role: 'Desenvolvedor Frontend Pleno',
    period: 'out. 2024 — dez. 2024',
    image: levvaLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Desenvolvimento de um UI Kit interno com componentes reutilizáveis, distribuídos como pacotes NPM em uma estrutura gerenciada com Lerna.',
    highlights: [
      'Criação de componentes reutilizáveis com React, TypeScript e Ant Design, distribuídos como pacotes NPM com Lerna.',
      'Implementação de testes unitários e de componentes com Jest e React Testing Library.',
      'Configuração de build com Rollup, documentação no Storybook e padronização com ESLint e Prettier.',
    ],
  },
  {
    company: 'QUAY',
    role: 'Desenvolvedor Frontend Pleno',
    period: 'ago. 2024 — out. 2024',
    image: quayLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Desenvolvimento de uma aplicação web de gestão de recursos humanos para a SOMA RH.',
    highlights: [
      'Desenvolvimento da aplicação com Angular 17, TypeScript e Ng Zorro.',
      'Criação de interfaces com cálculos dinâmicos inspiradas em planilhas.',
      'Versionamento com Git e acompanhamento das entregas no Azure DevOps.',
    ],
  },
  {
    company: 'Nasajon',
    role: 'Desenvolvedor Frontend Júnior',
    period: 'jan. 2022 — mai. 2024',
    image: nasajonLogo,
    imageWidth: 500,
    imageHeight: 520,
    summary:
      'Desenvolvimento e evolução de aplicações para automação de processos internos e sistemas de RH integrados a APIs.',
    highlights: [
      'Desenvolvimento de aplicações web para automação de processos internos, com integração a APIs.',
      'Manutenção de sistemas de RH com Angular, TypeScript, JavaScript, SCSS, Webpack e Docker.',
      'Desenvolvimento de aplicação de autoadmissão com Flutter, Dart, Clean Architecture, testes unitários, internacionalização e organização multirepo.',
    ],
    previousRoles: [
      {
        role: 'Assistente de Testes e Qualidade de Software',
        period: 'nov. 2020 — jan. 2022',
        summary: 'Automação de testes em sistemas ERP com Python.',
      },
      {
        role: 'Estagiário de Testes e Qualidade de Software',
        period: 'jul. 2019 — nov. 2020',
        summary: 'Automação de testes em sistemas ERP com Python e Groovy.',
      },
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'LIPCAT',
    context: 'Projeto independente',
    image: lipcatLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Desenvolvimento para o LIPCAT/UFRJ de uma aplicação web composta por landing page e sistema interno integrado a APIs.',
    highlights: [
      'React, Next.js e TypeScript',
      'Interfaces responsivas com Tailwind CSS e Material Design',
      'Internacionalização com i18n',
      'Definição de layouts para fluxos claros e consistentes',
    ],
  },
]

export const education: Education[] = [
  {
    institution: 'FAETERJ-Rio',
    course: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    period: 'ago. 2017 — dez. 2022',
    image: faeterjLogo,
    imageWidth: 180,
    imageHeight: 180,
  },
  {
    institution: 'IFRJ',
    course: 'Técnico em Petróleo e Gás integrado ao ensino médio',
    period: '2010 — 2016',
    image: ifrjLogo,
    imageWidth: 1016,
    imageHeight: 1256,
  },
]

export const skills: Skill[] = [
  ['React', 'Frontend', 'react'],
  ['TypeScript', 'Linguagem', 'typescript'],
  ['JavaScript', 'Linguagem', 'javascript'],
  ['Angular', 'Frontend', 'angular'],
  ['Next.js', 'Frontend', 'nextdotjs'],
  ['Zustand', 'Estado', 'react'],
  ['React Hook Form', 'Formulários', 'reacthookform'],
  ['Zod', 'Validação', 'zod'],
  ['Axios', 'Integração', 'axios'],
  ['HTML semântico', 'Web', 'html5'],
  ['CSS e SCSS', 'Estilos', 'sass'],
  ['Vite', 'Build', 'vite'],
  ['Jest e RTL', 'Testes', 'jest'],
  ['Storybook', 'Documentação', 'storybook'],
  ['FastAPI', 'BFF', 'fastapi'],
  ['NestJS', 'BFF', 'nestjs'],
  ['Docker', 'Infraestrutura', 'docker'],
  ['Flutter e Dart', 'Mobile', 'flutter'],
].map(([name, category, icon]) => ({
  name,
  category,
  iconUrl: `https://cdn.simpleicons.org/${icon}/0D625D`,
}))
