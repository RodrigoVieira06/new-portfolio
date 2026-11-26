import faeterjLogo from '../assets/education/faeterj.jpg'
import ifrjLogo from '../assets/education/ifrj.png'
import hitssLogo from '../assets/experience/hitss.png'
import levvaLogo from '../assets/experience/levva.png'
import nasajonLogo from '../assets/experience/nasajon.png'
import quayLogo from '../assets/experience/quay.png'
import lipcatLogo from '../assets/projects/lipcat.png'
import meuDinheiroLogo from '../assets/projects/meu-dinheiro.png'
import wppDiscretoLogo from '../assets/projects/wpp-discreto.png'

export type Experience = {
  primaryTechnologies: string[]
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

export type ProjectCaseStudy = {
  background: string
  availability: string
  decisions: { title: string; description: string }[]
  codeLinks: { label: string; url: string; description: string }[]
}

export type Project = {
  caseStudy?: ProjectCaseStudy
  category: string
  primaryTechnologies: string[]
  technologyLabels?: Record<string, string>
  technologies: string[]
  note?: string
  repositoryUrl?: string
  productionUrl?: string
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

export const profile = {
  links: {
    github: 'https://github.com/RodrigoVieira06',
    linkedin: 'https://www.linkedin.com/in/rodrigovieira12/',
  },
  role: 'Desenvolvedor Frontend Sênior',
  introduction:
    'Desenvolvo aplicações web com React e TypeScript. Trabalho com microfrontends, bibliotecas de componentes e integração com APIs e BFFs.',
  biography: [
    'Comecei em tecnologia em 2019, com automação de testes em sistemas ERP. Em 2022, passei a trabalhar com desenvolvimento frontend. Hoje sou Desenvolvedor Frontend Sênior na Hitss Brasil.',
    'Estruturo aplicações React, defino padrões para microfrontends e desenvolvo bibliotecas de componentes. Também trabalho na integração com APIs e em BFFs com NestJS e FastAPI.',
    'Também escrevo testes unitários e de componentes. Orientei desenvolvedores juniores e conduzi apresentações técnicas, além de acompanhar um produto desde a concepção até o uso em produção pelo cliente.',
  ],
}

export const experiences: Experience[] = [
  {
    company: 'Hitss Brasil',
    primaryTechnologies: ['React', 'TypeScript', 'Vite'],
    role: 'Desenvolvedor Frontend Sênior',
    period: 'fev. 2025 — atual',
    image: hitssLogo,
    imageWidth: 976,
    imageHeight: 976,
    summary:
      'Na Hitss Brasil, desenvolvo o frontend de um sistema de gestão de redes para a Claro. A aplicação usa React e microfrontends organizados em repositórios separados.',
    highlights: [
      'Estruturei o frontend em React, com repositórios separados e microfrontends integrados por Vite Module Federation.',
      'Criei a base das microaplicações e defini padrões com React Router, Zustand, React Hook Form, Zod e Axios, além de testes com Jest e React Testing Library.',
      'Desenvolvi integrações com BFFs em NestJS e FastAPI e participei da implementação da arquitetura do frontend.',
      'Orientei desenvolvedores juniores e conduzi apresentações técnicas e demonstrações para a equipe e outras pessoas envolvidas no projeto.',
      'Criei uma biblioteca interna de componentes com React, Rspack e Storybook, distribuída como pacote NPM em um Nexus privado.',
      'Contribuí para o desenvolvimento do produto desde a concepção até o uso em produção pelo cliente.',
    ],
  },
  {
    company: 'Levva',
    primaryTechnologies: ['React', 'TypeScript', 'Ant Design'],
    role: 'Desenvolvedor Frontend Pleno',
    period: 'out. 2024 — dez. 2024',
    image: levvaLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Na Levva, trabalhei em um UI Kit interno para distribuir componentes React entre aplicações, com pacotes NPM gerenciados por Lerna.',
    highlights: [
      'Desenvolvi componentes reutilizáveis com React, TypeScript e Ant Design para o UI Kit.',
      'Implementei testes unitários e de componentes com Jest e React Testing Library.',
      'Configurei o build com Rollup, documentei os componentes no Storybook e padronizei o código com ESLint e Prettier.',
    ],
  },
  {
    company: 'QUAY',
    primaryTechnologies: ['Angular 17', 'TypeScript', 'Ng Zorro'],
    role: 'Desenvolvedor Frontend Pleno',
    period: 'ago. 2024 — out. 2024',
    image: quayLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Na QUAY, desenvolvi interfaces para uma aplicação web de gestão de recursos humanos da SOMA RH.',
    highlights: [
      'Implementei telas com Angular 17, TypeScript e Ng Zorro.',
      'Criei interfaces com cálculos dinâmicos e comportamento de planilhas.',
      'Usei Git para versionar o código e Azure DevOps para acompanhar as entregas.',
    ],
  },
  {
    company: 'Nasajon',
    primaryTechnologies: ['Angular', 'TypeScript', 'Flutter'],
    role: 'Desenvolvedor Frontend Júnior',
    period: 'jan. 2022 — mai. 2024',
    image: nasajonLogo,
    imageWidth: 500,
    imageHeight: 520,
    summary:
      'Na Nasajon, trabalhei em aplicações web para automação de processos internos e em sistemas de RH. Também participei do desenvolvimento de um aplicativo de autoadmissão.',
    highlights: [
      'Desenvolvi interfaces integradas a APIs para automatizar processos internos.',
      'Implementei funcionalidades e fiz manutenção em sistemas de RH com Angular, TypeScript, JavaScript, SCSS, Webpack e Docker.',
      'Trabalhei em um aplicativo de autoadmissão com Flutter e Dart, usando Clean Architecture, testes unitários, internacionalização e repositórios separados.',
    ],
    previousRoles: [
      {
        role: 'Assistente de Testes e Qualidade de Software',
        period: 'nov. 2020 — jan. 2022',
        summary: 'Automatizei testes de sistemas ERP com Python.',
      },
      {
        role: 'Estagiário de Testes e Qualidade de Software',
        period: 'jul. 2019 — nov. 2020',
        summary: 'Automatizei testes de sistemas ERP com Python e Groovy.',
      },
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'Wpp Discreto',
    productionUrl: 'https://wpp-discreto.vercel.app/',
    technologyLabels: { 'Chrome Extensions / Manifest V3': 'Manifest V3' },
    primaryTechnologies: [
      'TypeScript',
      'Chrome Extensions / Manifest V3',
      'SCSS',
    ],
    category: 'Extensão para Chrome',
    context: 'Projeto independente',
    image: wppDiscretoLogo,
    imageWidth: 128,
    imageHeight: 128,
    summary:
      'Criei uma extensão para o WhatsApp Web que permite desfocar conversas e mídias e exibir apelidos de grupos e contatos apenas no navegador do usuário.',
    technologies: [
      'TypeScript',
      'Chrome Extensions / Manifest V3',
      'SCSS',
      'esbuild',
      'Jest',
    ],
    highlights: [
      'Desfoque das prévias na lista lateral e da conversa aberta, com controles de intensidade e de área legível.',
      'Seleção de fotos, vídeos e figurinhas para desfocar, com controle separado do texto da conversa.',
      'Busca nas conversas carregadas na lista lateral para cadastrar, editar e remover apelidos locais.',
      'Interface em português e inglês, com temas claro, escuro ou automático e tamanho de texto ajustável.',
      'Preferências e apelidos salvos no navegador. A extensão não armazena o conteúdo das conversas nem o envia a servidores externos.',
    ],
    note: 'O desfoque altera apenas a exibição: não criptografa o conteúdo nem impede acesso técnico à página. Projeto independente, sem vínculo oficial com WhatsApp ou Meta.',
    repositoryUrl: 'https://github.com/RodrigoVieira06/wpp-discreto',
  },
  {
    name: 'LIPCAT',
    productionUrl: 'https://www.lipcat.com.br/',
    primaryTechnologies: ['React', 'Next.js', 'TypeScript'],
    category: 'Desenvolvimento web',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Material Design',
      'i18n',
    ],
    context: 'Projeto freelance',
    image: lipcatLogo,
    imageWidth: 200,
    imageHeight: 200,
    summary:
      'Desenvolvi a página de apresentação e as interfaces de um sistema interno para o LIPCAT, laboratório de análises da UFRJ, com integração a APIs.',
    highlights: [
      'Construí as interfaces com React, Next.js e TypeScript.',
      'Implementei layouts responsivos com Tailwind CSS e Material Design.',
      'Adicionei suporte a múltiplos idiomas com i18n.',
      'Defini os layouts da página de apresentação e do sistema interno.',
    ],
  },
  {
    name: 'Meu Dinheiro',
    primaryTechnologies: ['Flutter', 'Dart', 'Cloud Firestore'],
    category: 'Aplicativo de finanças pessoais',
    context: 'TCC / 2022',
    image: meuDinheiroLogo,
    imageWidth: 393,
    imageHeight: 357,
    summary:
      'Desenvolvi um aplicativo em Flutter para registrar receitas e despesas, organizar cartões e acompanhar o saldo e o balanço mensal.',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase Authentication',
      'Cloud Firestore',
      'Flutter Modular',
      'Flutter Triple',
      'FL Chart',
    ],
    repositoryUrl:
      'https://github.com/RodrigoVieira06/projeto-controle-financeiro',
    highlights: [
      'Cadastro de receitas e despesas com categorias e formas de pagamento.',
      'Organização de cartões de crédito e débito e consulta das movimentações por mês e ano.',
      'Painel com saldo, médias mensais e gráfico das movimentações ao longo do ano.',
      'Gráficos de distribuição das receitas e despesas por categoria e dos gastos por cartão.',
    ],
    caseStudy: {
      background:
        'Criei o Meu Dinheiro como TCC de Análise e Desenvolvimento de Sistemas na FAETERJ-Rio, em 2022. Usei como referência uma planilha que eu mantinha para organizar minhas finanças. O aplicativo reúne esses registros em resumos mensais e gráficos.',
      availability: 'Código público · Sem versão em produção',
      decisions: [
        {
          title: 'Módulos e estados',
          description:
            'Organizei as rotas por funcionalidade com Flutter Modular e usei Flutter Triple para tratar carregamento, dados e erros nas telas.',
        },
        {
          title: 'Autenticação e dados',
          description:
            'Usei Firebase Authentication para as contas e Cloud Firestore para armazenar movimentações, categorias e cartões associados ao perfil do usuário.',
        },
      ],
      codeLinks: [
        {
          label: 'Rotas e módulos',
          description:
            'Rotas de login, painel, movimentações, categorias, cartões e gráficos.',
          url: 'https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/core/module/app_module.dart',
        },
        {
          label: 'Cálculos do painel',
          description:
            'Cálculo do saldo e das médias mensais na store da visão geral.',
          url: 'https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/screens/home/stores/visaogeral_store.dart',
        },
        {
          label: 'Persistência de movimentações',
          description:
            'Leitura e gravação de receitas e despesas no Firestore.',
          url: 'https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/services/movimentacoes_service.dart',
        },
      ],
    },
  },
]

export const education: Education[] = [
  {
    institution: 'FAETERJ-Rio',
    course: 'Graduação em Análise e Desenvolvimento de Sistemas',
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
