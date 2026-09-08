# Arquitetura e contexto para IAs

## Propósito

Este repositório contém o portfólio público de Rodrigo Vieira Lima. A prioridade é apresentar seu perfil, trabalhos e trajetória profissional confirmada de modo objetivo, acessível, responsivo e fácil de manter.

## Mapa do sistema

```text
App
├── ParticleBackground  partículas decorativas desfocadas e contínuas
├── useOpeningSequence  controla os estágios da abertura inicial
├── Header              navegação por âncoras, fixa, e alternância de tema
├── Hero                apresentação progressiva, CTAs e retrato pessoal
├── About               narrativa e habilidades
├── Experience          cards com expansão coordenada dentro da faixa
│   └── CardCarousel    grade animada de até três cards, sem ciclo
├── Portfolio           carrossel de projetos independentes
│   └── Carousel
├── Education           formação acadêmica confirmada
└── Contact             formulário validado e mailto seguro
    └── useContactForm  schema Zod + React Hook Form
```

Fora da árvore React, `index.html` concentra os metadados de descoberta e o JSON-LD, enquanto `public/robots.txt` e `public/sitemap.xml` publicam as diretivas de rastreamento. `scripts/check-seo.mjs` impede divergências entre esses arquivos e a origem canônica.

## Decisões

- `src/data/portfolio.ts` é a fonte única para experiências, progressão de cargos, projetos, formação e skills. Os currículos em `docs/personal/` são referências documentais complementares; alterar os dados tipados antes de alterar a visualização.
- As seções compõem a página e não devem acessar APIs diretamente.
- `src/components/ui` concentra primitivos no padrão shadcn: composição, variantes CVA e `cn`.
- SCSS é global por escolha deliberada para uma landing compacta. Novos estilos devem usar o prefixo da seção/componente.
- O tema é controlado por `data-theme` no elemento `html`. A preferência segue o sistema no primeiro acesso e fica persistida como `theme`.
- `useOpeningSequence` controla a abertura em quatro marcos de um segundo: título, retrato, descrição e página completa. Até o último marco, `App` monta somente o Hero progressivo e usa `app--opening` para bloquear a rolagem. Cada bloco revelado, inclusive `hero__description`, possui sua própria animação de entrada. Com `prefers-reduced-motion`, o hook vai diretamente a `complete`.
- O `Header` usa o novo símbolo geométrico transparente da marca. A prop `theme` seleciona `src/assets/logo/logo-rv.png` no tema claro e `src/assets/logo/logo-rv-monochrome.png` no tema escuro, preservando contraste sem alterar dimensões.
- Os assets locais são organizados por finalidade. `src/assets/brand/` preserva os arquivos-fonte da identidade, `src/assets/logo/` concentra as variantes consumidas pela interface e `src/assets/personal/` as fotos pessoais; demais imagens devem entrar em subpastas semânticas ao serem incluídas, sem assets na raiz de `src/assets/`.
- O Hero usa `src/assets/personal/personalPhoto.jpg` em um `img` acessível, preenchendo e recortando o card com `object-fit: cover`, sem alterar sua orientação. A foto é pré-carregada e decodificada antes de seu fade, com dimensões intrínsecas explícitas. A cópia reserva sua altura final durante a abertura, evitando reposicionamentos quando descrição e ações são montadas. O Grid posiciona visualmente o retrato à esquerda do texto, preservando o texto primeiro na ordem semântica. O card não contém gradiente nem textos, e o link do LinkedIn fica externo, à esquerda dele.
- A paleta deriva da nova marca: verde vivo, verde secundário e cinzas, combinados com superfícies claras e escuras. `src/styles/globals.scss` mantém os tons originais em preenchimentos e variantes mais contrastantes para texto e foco.
- `ParticleBackground` é decorativo, usa `aria-hidden`, não responde ao cursor e respeita `prefers-reduced-motion`.
- A classe global `text-backdrop` é aplicada aos blocos textuais para desfocar as partículas abaixo deles e preservar a leitura.
- A grade de habilidades recebe `iconUrl` dos dados profissionais e renderiza logotipos decorativos, com o nome da tecnologia preservado no conteúdo.
- `CardCarousel` é um componente reutilizável que mantém o início da janela visível, exibe até três cards no desktop, dois em telas intermediárias e um no mobile. Quando recebe um índice expandido, redistribui suas colunas para ampliar o item ativo e reduzir os demais com uma transição de grade. As setas e o teclado movem a janela em uma posição, recolhem a expansão atual, respeitam os limites e não criam ciclo; o rodapé informa intervalo e progresso.
- `Experience` usa cards resumidos clicáveis e mantém o índice da empresa expandida. A seleção insere contexto, atuações e, quando existente, `previousRoles` dentro do próprio card; clicar novamente o recolhe. Os cards vizinhos preservam logo e empresa em uma apresentação reduzida, permanecendo selecionáveis. `Portfolio` conserva o `Carousel` de peça única e usa `src/assets/projects/`, mantendo LIPCAT fora do histórico empresarial. `Education` usa `src/assets/education/` para FAETERJ-Rio e IFRJ.
- O formulário usa `mailto:`. Não inventar endpoint. Se houver backend, trocar a implementação de `onSubmit` no hook e manter o schema e os testes.
- A origem canônica é `https://rodrigovieira.vercel.app/`. O HTML publica metadados descritivos, Open Graph, Twitter Card e um JSON-LD `Person` formado somente por dados profissionais confirmados. `public/` contém o favicon atual, usado também nos metadados sociais, além de `robots.txt` e sitemap.
- Fontes externas usam conexões antecipadas no documento. O retrato do Hero tem prioridade alta; imagens abaixo da dobra declaram dimensões, decodificação assíncrona e carregamento adiado para reduzir disputa de rede e deslocamento de layout.

## Regras de evolução

1. Para um novo case, criar o tipo e dados em `src/data`, depois o componente de apresentação.
2. Escrever/atualizar testes antes ou junto da regra de interface alterada.
3. Manter HTML semântico, foco visível e contrastes adequados.
4. Nunca adicionar informação profissional não confirmada pelo currículo ou por Rodrigo.
5. Antes de entregar: `make check`, incluindo `pnpm seo:check`.

## Qualidade

- Jest e Testing Library cobrem o conteúdo estrutural, posicionamento profissional, alternância de tema, limites da navegação dos carrosséis, expansão das experiências, progressão de carreira, formação e validação do formulário.
- Biome faz lint, formatação e organização de imports. `scripts/check-seo.mjs` valida os metadados essenciais, a origem canônica, os arquivos de descoberta e os ativos públicos.
- Lefthook executa lint, testes e validação de SEO no pre-commit. `make check` reúne lint, testes, build e a mesma validação de SEO.
- Consulte `AGENTS.md` e `docs/REQUIREMENTS.md` para as regras completas de evolução.

## Limites

- Não há backend, analytics, CMS ou armazenamento de formulário.
- O Hero usa a foto local em `src/assets/personal/personalPhoto.jpg`, apresentada em um `img` com `alt="Rodrigo Vieira Lima"` e dimensões responsivas.
