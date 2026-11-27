# Arquitetura e contexto para IAs

## Propósito

Este repositório contém o portfólio público de Rodrigo Vieira Lima. A prioridade é apresentar seu perfil, trabalhos e trajetória profissional confirmada de modo objetivo, acessível, responsivo e fácil de manter.

## Mapa do sistema

```text
App
├── ParticleBackground  partículas desfocadas que respondem à rolagem
├── useOpeningSequence  controla os estágios da abertura inicial
├── Header              navegação por âncoras, fixa, e alternância de tema
├── Hero                apresentação progressiva, CTAs e retrato pessoal
├── About               narrativa e habilidades
├── Experience          cards com expansão coordenada dentro da faixa (ExpandableCard)
│   └── CardCarousel    grade animada de até três cards, sem ciclo
├── Portfolio           carrossel de projetos
│   └── CardCarousel + ExpandableCard
├── Education           formação acadêmica confirmada
└── Contact             formulário validado e mailto seguro
    └── useContactForm  schema Zod + React Hook Form
```

Fora da árvore React, `index.html` concentra os metadados de descoberta e o JSON-LD, enquanto `public/robots.txt` e `public/sitemap.xml` publicam as diretivas de rastreamento. `scripts/check-seo.mjs` impede divergências entre esses arquivos e a origem canônica.

`.github/workflows/quality.yml` representa a barreira de qualidade remota. O workflow publica o check `quality` para pull requests e pushes em `master`; a proteção da branch impede merges inválidos e o Deployment Check correspondente na Vercel impede a promoção automática de uma build antes da conclusão da CI.

## Decisões

- `useAnimatedCardSelection` e `runCardTransition` coordenam mudanças de seleção e navegação com a View Transitions API. Cada card recebe um nome estável para interpolar posição e dimensões, com troca curta de opacidade. Cliques rápidos interrompem o efeito anterior e as atualizações pendentes são aplicadas na ordem; seleção e foco não esperam o fim da animação. Sem a API, os cards usam uma entrada curta via Web Animations. Com redução de movimento, as trocas são imediatas.

- `SectionHeading` apresenta um único título por seção, sem numeração ou rótulo adicional, com descrição opcional.

- `profile` em `src/data/portfolio.ts` concentra cargo, apresentação e biografia usados por Hero e About. A redação usa ações em primeira pessoa e informações confirmadas nos currículos; datas e cargos permanecem iguais.
- `src/data/portfolio.ts` é a fonte única para experiências, progressão de cargos, projetos, formação e skills. Os currículos em `docs/personal/` são referências documentais complementares; alterar os dados tipados antes de alterar a visualização.
- As seções compõem a página e não devem acessar APIs diretamente.
- `src/components/ui` concentra primitivos no padrão shadcn: composição, variantes CVA e `cn`.
- SCSS global é dividido em tokens e regras comuns em `globals.scss` e parciais de layout, cards e seções. Novos estilos usam o prefixo da seção ou componente.
- O tema é controlado por `data-theme` no elemento `html`. A preferência segue o sistema no primeiro acesso e fica persistida como `theme`. Ao alternar, as variáveis de cor registradas em CSS fazem a transição. A troca é imediata com redução de movimento.
- `useOpeningSequence` controla a abertura em quatro marcos de um segundo: título, retrato, descrição e página completa. Até o último marco, `App` exibe o Hero progressivo e usa `app--opening` para bloquear a rolagem. O Hero reserva a composição inteira desde o primeiro render. Visitas seguintes usam a marca local `portfolio-opening-seen`. Com `prefers-reduced-motion`, o hook vai diretamente a `complete`.
- O `Header` usa o mesmo PNG transparente e colorido em ambos os temas. `src/assets/logo/logo-rv.png` é uma cópia do arquivo original `src/assets/brand/logo_rodrigo_vieira_principal.png`. No mobile, o botão de menu anuncia o estado e responde a Escape, devolvendo o foco ao botão. A seleção de um link leva o foco à seção.
- Os assets locais são organizados por finalidade. `src/assets/brand/` preserva os arquivos-fonte da identidade, `src/assets/logo/` concentra as variantes consumidas pela interface e `src/assets/personal/` as fotos pessoais; demais imagens devem entrar em subpastas semânticas ao serem incluídas, sem assets na raiz de `src/assets/`.
- O Hero deriva imagens WebP de 360, 660 e 990 px do retrato original em `src/assets/personal/personalPhoto.jpg`. O navegador escolhe a variante via `srcset` e `sizes`. O `img` acessível é montado desde o início, preenchendo e recortando o card com `object-fit: cover`, sem alterar sua orientação. A foto é solicitada com prioridade alta e decodificada antes de seu fade, com dimensões intrínsecas explícitas. A cópia reserva sua altura final durante a abertura, evitando reposicionamentos quando descrição e ações são montadas. O Grid posiciona visualmente o retrato à esquerda do texto, preservando o texto primeiro na ordem semântica. O card não contém gradiente nem textos, e o link do LinkedIn fica externo, à esquerda dele.
- A marca combina verde vivo e cinza. Em `src/styles/globals.scss`, fundos e superfícies usam tons neutros. O verde aparece no nome em destaque, nos títulos das seções, nos botões principais, nos links, nos ícones decorativos de tecnologias e nas partículas.
- `ParticleBackground` é decorativo, usa `aria-hidden` e não captura o ponteiro. A rolagem atualiza duas variáveis CSS em até uma chamada de `requestAnimationFrame` por quadro. O deslocamento é limitado e difere entre as duas camadas. Com `prefers-reduced-motion`, o componente desativa a escuta da rolagem e os pontos ficam estáticos.
- A classe global `text-backdrop` é aplicada aos blocos textuais para desfocar as partículas abaixo deles e preservar a leitura.
- A seção destaca seis tecnologias com ícones decorativos. A lista de outras tecnologias usa `details` e `summary` nativos. Navegadores com suporte a `::details-content` animam a expansão e o recolhimento. Quando a pessoa prefere reduzir movimento, a troca é imediata.
- Durante a expansão, `CardCarousel` mostra o card ativo e somente seus vizinhos imediatos, sem setas, inclusive no mobile. Selecionar um vizinho mantém a expansão e atualiza a janela. O teclado percorre os cards, transfere o foco ao selecionado e respeita os limites. No mobile, anterior e próximo ficam acima dos detalhes com logo e nome. O card ativo ocupa a largura inteira em uma coluna.
- `CardCarousel` é um componente reutilizável que mantém o início da janela visível, exibe até três cards no desktop, dois em telas intermediárias e um no mobile. Quando recebe um índice expandido, reorganiza o item ativo e seus vizinhos com View Transitions. No estado recolhido, as setas e o teclado movem a janela em uma posição, respeitam os limites e não criam ciclo; o rodapé mostra o progresso e anuncia o intervalo para leitores de tela.
- `Experience` usa cards resumidos clicáveis e mantém o índice da empresa expandida. A seleção insere contexto, atuações e, quando existente, `previousRoles` dentro do próprio card; clicar novamente o recolhe. Os cards vizinhos preservam logo e empresa em uma apresentação reduzida, permanecendo selecionáveis. `Portfolio` compartilha `CardCarousel` e `ExpandableCard` com a experiência e usa `src/assets/projects/`, mantendo LIPCAT e Wpp Discreto fora do histórico empresarial. `Education` usa `src/assets/education/` para FAETERJ-Rio e IFRJ.
- Os cards não exibem índices visuais, inclusive na formação; o carrossel preserva a contagem acessível e o indicador de intervalo. As setas usam um deslocamento de 2px no ícone com desaceleração suave, sem escala ou animação contínua.
- Os cards agrupam logo, nome e função/tipo em um cabeçalho compacto. O contexto da experiência fica visível no resumo e passa para os detalhes ao expandir, sem duplicação. As tecnologias principais ficam abaixo do resumo e os acessos externos compartilham o rodapé com a indicação de expansão. Links mantêm nomes acessíveis completos e área de toque de pelo menos 44px.
- `ExpandableCard` em `src/components/ui/expandable-card.tsx` compartilha a estrutura, os estados de expansão e a ação acessível entre experiências e projetos. Cada seção mantém sua seleção; navegar recolhe os detalhes. Projetos exibem resumo sem interação, capturas reais, tecnologias e recursos na expansão e link opcional para repositório acima da área clicável do card.
- `PrimaryTechnologies`, em `src/components/ui/primary-technologies.tsx`, mostra três tecnologias principais de cada projeto ou experiência no resumo, entre a identificação e a descrição. A seleção explícita fica em `primaryTechnologies` (nos projetos, como subconjunto de `technologies`), em `src/data/portfolio.ts`. O campo opcional `technologyLabels` permite abreviar rótulos na apresentação (por exemplo, Manifest V3), preservando o nome completo no título e no nome acessível do item. O slot opcional `summaryContent` de `ExpandableCard` insere essa faixa nos projetos e nas experiências. Os detalhes mostram as tecnologias complementares, sem repetir a seleção principal; cards minimizados preservam logo, nome e ação.
- `ProjectCaseStudy` apresenta o estudo do Meu Dinheiro, com origem no TCC, decisões técnicas, recursos e links para arquivos públicos. O campo opcional `caseStudy` de `Project` ativa essa apresentação apenas nesse aplicativo. `ExpandableCard` recebe ações opcionais para manter o acesso ao repositório visível com o card recolhido; a classe `project-study-card` limita os ajustes de logo e layout ao TCC. Fontes e limites estão em `docs/projects/meu-dinheiro.md`.
- O campo opcional `productionUrl` de `Project` fornece um link para o site publicado. O LIPCAT usa `https://www.lipcat.com.br/`, sem link para código. O Wpp Discreto usa `https://wpp-discreto.vercel.app/`, mantendo o repositório nos detalhes. Ambos oferecem acesso ao site antes e depois da expansão.
- O Wpp Discreto usa dados e ícone confirmados no projeto da extensão: desfoque visual, apelidos locais, temas e idiomas. Não se presume publicação na Chrome Web Store.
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
- O GitHub Actions usa `pnpm/setup`, Node.js 22, pnpm 11.20.0, cache e `pnpm install --frozen-lockfile`. Em seguida executa lint, testes, SEO check e build no job único `quality`, cujo nome deve permanecer estável para as proteções externas.
- Consulte `AGENTS.md` e `docs/REQUIREMENTS.md` para as regras completas de evolução.

## Limites

- Não há backend, analytics, CMS ou armazenamento de formulário.
- As capturas exibidas nos projetos vêm da extensão Wpp Discreto, do site público do LIPCAT e da figura 8 da monografia do Meu Dinheiro.

- `BrandIcon` usa os SVGs do Bootstrap Icons em `src/assets/social/`, com a licença MIT preservada. Os ícones são decorativos, reproduzem os paths dos arquivos-fonte e herdam a cor dos links por `currentColor`. `profile.links` centraliza LinkedIn, GitHub e o link do WhatsApp com o número em formato internacional.
