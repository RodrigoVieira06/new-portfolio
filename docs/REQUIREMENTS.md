# Requisitos do portfólio

## Finalidade

O portfólio apresenta quem Rodrigo Vieira Lima é profissionalmente, sua trajetória em tecnologia e os trabalhos que desenvolveu. A experiência deve tornar responsabilidades, competências e decisões técnicas fáceis de compreender, sem linguagem publicitária.

## Conteúdo confirmado

As informações profissionais são mantidas em `src/data/portfolio.ts` e incluem experiência na Hitss Brasil, Levva, QUAY e Nasajon; a progressão de qualidade de software para desenvolvimento frontend; o projeto freelance LIPCAT/UFRJ e o projeto independente Wpp Discreto; o TCC Meu Dinheiro (FAETERJ-Rio, 2022); formação na FAETERJ-Rio e no IFRJ; e as competências confirmadas nos currículos. `docs/personal/Profile.pdf` e `docs/personal/Curriculo Rodrigo Vieira 2026.pdf` funcionam como referências documentais complementares, mas os dados exibidos continuam centralizados no arquivo tipado.

## Requisitos funcionais

1. Exibir as seções Sobre mim, Experiência profissional, Projetos, Formação acadêmica e Contato em uma única página. Os cabeçalhos têm apenas um título, sem numeração ou rótulo duplicado.
2. Manter header fixo com navegação por âncoras, compensação para o topo e menu mobile acessível por teclado.
3. Oferecer temas claro e escuro; usar a preferência do sistema no primeiro acesso e permitir troca manual persistida.
4. Exibir fundo decorativo de partículas desfocadas com deslocamento suave ao rolar a página. O fundo não captura eventos de ponteiro e fica estático com redução de movimento.
5. Exibir formulário com validação de nome, e-mail e mensagem e abertura segura de `mailto:`; não enviar nem salvar dados.
6. Exibir as experiências em um carrossel linear de cards resumidos com contexto e três tecnologias principais visíveis, com até três empresas visíveis no desktop, adaptação responsiva, setas apenas quando houver conteúdo no respectivo sentido e detalhes expansíveis dentro do card escolhido. Durante a expansão, o card ativo ganha espaço e exibe somente o vizinho imediato à esquerda e à direita, quando existirem. As setas são ocultadas e os vizinhos permanecem selecionáveis, sem ciclo. No mobile, os vizinhos ocupam a faixa anterior ao card expandido para liberar espaço para os detalhes. Os projetos usam o mesmo card expansível em carrossel próprio, com resumo e três tecnologias principais visíveis antes da expansão. As tecnologias complementares e os recursos ficam nos detalhes, sem repetir as principais. Cada mudança de seleção deve ter uma transição suave de posição, dimensões e conteúdo, sem bloquear cliques rápidos ou teclado e com alternativa imediata para redução de movimento. Nenhum carrossel avança automaticamente.
7. Apresentar o LIPCAT como projeto freelance para um laboratório da UFRJ e o Wpp Discreto como projeto independente, sem inventar períodos ou vínculos empresariais. O LIPCAT deve oferecer acesso ao site em produção, sem divulgar código. O Wpp Discreto deve oferecer acesso ao site e manter o GitHub nos detalhes. No Wpp Discreto, informar os limites do desfoque visual e o armazenamento local de preferências e apelidos.
8. Exibir a formação acadêmica confirmada com as identidades visuais da FAETERJ-Rio e do IFRJ.
9. Exibir uma abertura inicial em quatro etapas de um segundo: título, retrato, função e descrição, depois o restante da página. A rolagem deve ficar bloqueada até a última etapa; em visitas seguintes e com `prefers-reduced-motion`, a página fica disponível de imediato.
10. Apresentar o Meu Dinheiro como TCC, com origem na planilha pessoal, recursos implementados, decisões técnicas e código público. O link do GitHub deve estar disponível com o card recolhido. Informar que não há versão em produção e oferecer atalhos para a implementação, sem aplicar essa apresentação aos demais projetos.
11. Exibir capturas reais das interfaces de projeto nos detalhes, com dimensões declaradas, texto alternativo e carregamento adiado. No LIPCAT, usar somente a página pública.
12. Permitir indexação da página pública com URL canônica, metadados sociais, dados estruturados profissionais, `robots.txt` e sitemap coerentes entre si.

## Requisitos de conteúdo e tom

- Escrever em português brasileiro, de modo concreto e profissional. Usar a primeira pessoa para descrever a atuação de Rodrigo e ações verificáveis nas contribuições, sem slogans ou autoavaliações.
- Facilitar a avaliação do perfil profissional por meio de cargos, responsabilidades, tecnologias e trabalhos confirmados, sem anunciar busca por emprego ou disponibilidade.
- O formulário deve explicar que prepara um e-mail e que o visitante precisa concluir o envio no próprio aplicativo; suas mensagens de validação devem refletir os limites reais dos campos.
- Apresentar trajetória, trabalhos e identidade profissional por seu contexto e relevância técnica.
- Não declarar disponibilidade nem oferecer serviços sem confirmação explícita.
- Priorizar responsabilidades, tecnologias e histórico verificável.
- Evitar promessas, chamadas de venda, slogans e frases de impacto.

## Direção visual

- Usar branco, cinza e grafite como base da interface. Manter o símbolo colorido original nos dois temas.
- O símbolo contém verde vivo `#00ea90`, verde secundário `#0ca579`, cinza `#6b6b6b` e cinza-claro `#c1c1c1`. Usar variantes do verde nos títulos e destaques, botões principais, links, ícones de tecnologias e estados interativos. As partículas usam verde translúcido.
- Manter a interface minimalista, responsiva, com foco visível e contraste adequado. Os cards não exibem numeração ordinal; datas e informações de paginação permanecem disponíveis. A seta do carrossel responde ao hover com deslocamento curto do ícone, sem aumento de escala, respeitando redução de movimento.
- Partículas são decorativas: não podem dificultar leitura ou interação. Sob blocos de texto, devem receber desfoque adicional por uma superfície translúcida.
- As habilidades usam logotipos decorativos de tecnologias confirmadas, mantendo seus nomes como texto acessível.
- Os arquivos-fonte da identidade ficam em `src/assets/brand/`, as variantes usadas pela interface em `src/assets/logo/` e fotos pessoais em `src/assets/personal/`. Ao incluir novas imagens, organize-as em subpastas por finalidade e mantenha `src/assets/` sem assets na raiz.
- Marcas de empregadores ficam em `src/assets/experience/`, imagens de projetos em `src/assets/projects/` e instituições de ensino em `src/assets/education/`.
- O card de retrato do Hero exibe somente a foto local, recortada para preencher o espaço e com orientação original. Ele fica visualmente à esquerda do texto em todos os tamanhos; não deve conter gradiente, iniciais ou cargo. Apenas o link do LinkedIn permanece como detalhe externo à esquerda do card.

## Critérios de aceite para mudanças

1. Dados profissionais continuam centralizados e confirmados.
2. Os dois temas permanecem utilizáveis e com contraste suficiente.
3. A navegação por teclado e a responsividade não regressam.
4. Novos comportamentos têm testes adequados.
5. `make check` passa antes da entrega.
6. A navegação das experiências para no primeiro e no último conjunto, sem formar ciclo.
7. O documento mantém um único `h1`, hierarquia de títulos, landmarks semânticos e metadados coerentes com o conteúdo visível.
8. `pnpm seo:check` valida canonical, metadados essenciais, JSON-LD, arquivos de descoberta e ativos públicos como parte de `make check`.
9. Imagens declaram dimensões intrínsecas; somente conteúdo prioritário evita carregamento adiado.
10. Pull requests e pushes para `master` executam instalação reproduzível, lint, testes, validação de SEO e build no GitHub Actions.
11. A branch de produção exige o check `quality`, e a Vercel usa esse mesmo resultado como Deployment Check antes de promover uma build ao domínio público.
