# Guia de desenvolvimento do portfólio

## Objetivo do produto

Este é o portfólio público de Rodrigo Vieira Lima. A página deve apresentar com clareza quem ele é profissionalmente, os trabalhos que desenvolveu, sua trajetória, competências e formas de contato.

## Fonte de verdade profissional

- `src/data/portfolio.ts` é a fonte única para empresas, cargos, períodos, resumos, destaques e habilidades.
- `docs/personal/Profile.pdf` e `docs/personal/Curriculo Rodrigo Vieira 2026.pdf` são fontes documentais complementares; informações aproveitadas na página devem primeiro ser consolidadas em `src/data/portfolio.ts`.
- Não inclua experiências, resultados, métricas, projetos, certificações ou tecnologias que não estejam confirmados nesse arquivo ou pelo Rodrigo.
- Ao adicionar um case público, defina primeiro seu tipo e dados em `src/data/` e só depois crie sua apresentação.

## Linguagem e conteúdo

- Use português brasileiro, tom direto, profissional e verificável.
- Priorize a compreensão do perfil profissional: cargo, contexto, responsabilidades, tecnologias, evolução de carreira e contato.
- Apresente trabalhos e trajetória por seu contexto profissional e técnico, sem direcionar o texto a processos seletivos.
- Não transforme o conteúdo em anúncio de disponibilidade, oferta de serviços ou promessa comercial.
- Evite slogans, frases de impacto, superlativos e clichês como “transformar negócios”, “fazer acontecer” ou “criar algo relevante”.

## Arquitetura

```text
App
├── ParticleBackground  camada decorativa animada e inacessível ao leitor de tela
├── Header              navegação fixa e alternância de tema
├── Hero                abertura em etapas, posicionamento profissional e CTAs
├── About               resumo profissional e habilidades
├── Experience          cards com detalhes expansíveis internamente
│   └── CardCarousel    grade animada, linear e responsiva
├── Portfolio           projetos em cards expansíveis
│   └── CardCarousel + ExpandableCard (compartilhados com Experience)
├── Education           formação acadêmica
└── Contact             formulário validado que abre mailto:
    └── useContactForm  schema Zod e integração com React Hook Form
```

## Interface e acessibilidade

- Use React com TypeScript estrito e SCSS global. Não introduza Tailwind.
- Mantenha componentes de interface em `src/components/ui/`, usando o padrão existente com CVA, Radix Slot e `cn`.
- O menu fica fixo no topo; preserve `scroll-padding-top` quando ajustar seu tamanho.
- Há temas claro e escuro. A preferência inicial segue o sistema, pode ser alterada no header e é salva em `localStorage` como `theme`.
- Na primeira visita, a página faz uma abertura de quatro segundos: título aos 1s, retrato aos 2s, função e descrição aos 3s e o restante da página aos 4s. Cada novo bloco deve ter transição suave própria. Enquanto ela ocorre, a rolagem fica bloqueada. Em visitas seguintes e com `prefers-reduced-motion`, renderize a página completa imediatamente, sem espera nem bloqueio.
- O header usa `src/assets/logo/logo-rv.png`, o símbolo geométrico colorido da marca, nos dois temas. O PNG é transparente e não traz texto.
- `src/assets/brand/` preserva os arquivos-fonte entregues da identidade visual, `src/assets/logo/` concentra as variantes usadas pela interface e `src/assets/personal/` as fotos pessoais. Não deixe assets diretamente na raiz de `src/assets/`; novos tipos de imagem devem usar uma subpasta semântica própria quando forem adicionados.
- Marcas de empresas ficam em `src/assets/experience/`, projetos em `src/assets/projects/` e instituições em `src/assets/education/`.
- Os carrosséis de experiência e projetos devem ter controles acessíveis, navegação por teclado e não devem avançar automaticamente. A experiência usa até três cards simultâneos, navegação sem ciclo e detalhes expansíveis dentro do card ativo; ao expandir um card, as setas desaparecem e apenas os vizinhos imediatos permanecem reduzidos, com identificação e ação. No mobile, anterior e próximo ficam à esquerda e à direita numa faixa acima do card expandido, que ocupa toda a largura.
- Mudanças de seleção nos carrosséis usam `useAnimatedCardSelection` e `runCardTransition`, com identificação estável por card para animar posição e conteúdo. Preserve a resposta a cliques rápidos e teclado, a alternativa sem View Transitions e a troca imediata com `prefers-reduced-motion`.
- O retrato principal usa versões WebP responsivas de `src/assets/personal/personalPhoto.jpg`: no Hero, ele ocupa todo o card e é recortado por CSS, mantendo sua orientação original. Pré-carregue e decodifique a foto antes do fade de entrada, e informe suas dimensões intrínsecas para evitar saltos de layout. Visualmente, o card fica à esquerda do texto; preserve a ordem semântica do texto antes dele. Reserve a altura final do bloco de texto durante a abertura. Mantenha o `alt="Rodrigo Vieira Lima"` e não inclua texto sobre a foto; o link do LinkedIn permanece como detalhe externo, à esquerda do card.
- Use superfícies brancas, cinzas e grafite. Aplique variantes do verde da marca aos títulos, botões principais, links, ícones de tecnologias, foco e estados interativos. O fundo usa pontos verdes translúcidos.
- O fundo contém partículas desfocadas em duas camadas. As camadas reagem à rolagem com deslocamento limitado, sem capturar o ponteiro ou mover o conteúdo. Use `aria-hidden` e deixe o fundo estático com `prefers-reduced-motion`.
- Todo bloco textual exposto sobre o fundo deve usar a classe `text-backdrop`, que aplica desfoque adicional às partículas sem alterar seu conteúdo.
- As tecnologias em destaque podem usar logotipos decorativos do Simple Icons. As demais ficam em uma lista expansível; mantenha o nome da tecnologia em texto e use apenas tecnologias confirmadas em `src/data/portfolio.ts`.
- Mantenha semântica HTML, foco visível, contraste suficiente e comportamento responsivo a partir de 760px.

## Formulário

- Não há backend, analytics ou armazenamento de dados.
- O formulário valida nome, e-mail e mensagem com Zod e abre o cliente de e-mail para `rodrigovlima06@gmail.com`.
- Não crie endpoint, persistência ou envio de terceiros sem uma decisão explícita.

## SEO e descoberta

- Preserve em `index.html` título e descrição únicos, idioma `pt-BR`, URL canônica absoluta, diretivas de indexação, metadados Open Graph/Twitter e JSON-LD do tipo `Person`.
- A origem pública canônica é `https://rodrigovieira.vercel.app/`. Se o domínio de produção mudar, atualize em conjunto `index.html`, `public/robots.txt`, `public/sitemap.xml`, `scripts/check-seo.mjs` e a documentação.
- Dados estruturados e metadados também obedecem a `src/data/portfolio.ts`: não inclua cargo, vínculo, formação, tecnologia, perfil social ou outra informação profissional não confirmada.
- Mantenha `public/robots.txt` liberando a página pública e apontando para `public/sitemap.xml`; toda URL publicada nesses arquivos deve ser absoluta, canônica e usar HTTPS.
- Preserve `public/favicon.png`, que também representa a marca nos metadados sociais enquanto não houver um card específico aprovado. Imagens sociais devem possuir texto alternativo nos metadados; imagens de conteúdo devem declarar dimensões intrínsecas e usar carregamento adiado abaixo da dobra.
- Preserve apenas um `h1`, a hierarquia progressiva de títulos e elementos semânticos (`main`, `section`, `article`, `nav`, `footer`). Conteúdo relevante não deve existir somente como imagem ou depender de interação para ser identificado.
- Não adicione `noindex`, bloqueios no `robots.txt`, URLs provisórias, metatags `keywords`, conteúdo oculto para buscadores ou dados estruturados que não correspondam à página visível.
- Toda mudança que afete URL pública, conteúdo indexável, metadados, estrutura semântica ou arquivos de descoberta deve atualizar a validação de SEO quando necessário e passar em `pnpm seo:check` como parte de `make check`.

## Qualidade obrigatória

- Atualize ou inclua testes ao alterar comportamento, conteúdo relevante ou fluxos de interface.
- Use Jest e Testing Library. Os testes atuais cobrem áreas principais, alternância de tema, logo colorida nos dois temas, navegação ativa e validação do formulário.
- Antes de entregar, execute `make check` (lint, testes, build e validação de SEO). Se o wrapper do pnpm estiver indisponível, execute os binários locais equivalentes e informe o motivo.
- O pre-commit executa `pnpm lint`, `pnpm test` e `pnpm seo:check`; mantenha todos aprovados.
- `.github/workflows/quality.yml` executa instalação com lockfile congelado, lint, testes, SEO check e build em pull requests e pushes para `master`. Preserve o nome do job `quality`, usado como check obrigatório no GitHub e na Vercel.
- A proteção da `master` deve exigir o check `quality` antes do merge. Na Vercel, configure o mesmo GitHub Action em Deployment Checks para impedir que uma build seja promovida ao domínio de produção antes da aprovação da pipeline.
- Formate e organize imports com Biome. Não use `any`.

## Documentação

- Consulte `docs/ARCHITECTURE.md` para a implementação atual.
- Consulte `docs/REQUIREMENTS.md` para requisitos de produto, conteúdo e qualidade.
- Consulte `docs/CONTENT_REVIEW.md` para os critérios da revisão editorial e a correspondência com os currículos.
- Consulte `.codex/skills/portfolio-frontend/SKILL.md` antes de executar mudanças de frontend neste projeto.
- Atualize este guia ao adicionar, remover ou alterar workflows em `.github/workflows/`.
