# Revisão dos textos do portfólio

## Direção editorial

O conteúdo deve permitir que o leitor entenda o cargo de Rodrigo, o que ele desenvolveu e em quais contextos trabalhou. A finalidade profissional orienta a seleção dos fatos, sem chamadas de contratação, anúncio de disponibilidade ou oferta de serviços.

A revisão usa os critérios da skill `stop-slop`: voz ativa, fatos específicos, frases completas e corte de repetições. Não inclui métricas, resultados ou responsabilidades novos.

## Diagnóstico e alterações

| Área | Problema encontrado | Alteração |
| --- | --- | --- |
| Abertura | Uma frase longa reunia arquitetura, integrações e tecnologias. | Duas frases apresentam a atuação com React e TypeScript e o contexto técnico. |
| Sobre | Repetia a abertura e terminava com uma explicação abstrata sobre qualidade. | Mostra a passagem de testes para frontend e responsabilidades verificáveis. |
| Experiências | Listas de substantivos escondiam a contribuição de Rodrigo. | Ações em primeira pessoa: estruturar aplicações, definir padrões, criar bibliotecas, testar e orientar a equipe. |
| Projetos | Misturava descrições de produto com listas de tecnologias e avaliações vagas de usabilidade. | Resumos em primeira pessoa; recursos e tecnologias ficam nos detalhes. |
| TCC | O contexto repetia parte da lista de recursos. | Separa a origem acadêmica da implementação e mantém os links de código. |
| Formação | A descrição não acrescentava informação sobre os cursos. | Nomeia a graduação na FAETERJ-Rio e a formação técnica no IFRJ. |
| Contato | “Me conte sobre o desafio” sugeria oferta de serviços. “Enviar mensagem” e a confirmação indicavam mais do que o site faz. | Convite direto ao contato, botão “Preparar e-mail” e instrução para concluir o envio no aplicativo. |
| Validação | Pedia nome completo e mais informações sobre um projeto, embora o schema valide tamanho. | Mensagens informam os limites de 2 caracteres para nome e 10 para mensagem. |
| SEO e rodapé | Descrições genéricas e texto redundante. | Metadados resumem experiência e trabalhos; rodapé identifica a stack. |

## Exemplos

- “Estruturação e início da aplicação React...” passou a “Estruturei o frontend em React, com repositórios separados e microfrontends integrados por Vite Module Federation.”
- “Definição de layouts para fluxos claros e consistentes” passou a “Defini os layouts da página de apresentação e do sistema interno.”
- “A base acadêmica que acompanha minha trajetória em tecnologia” passou a identificar a graduação e a formação técnica.

Nomes próprios, cargos, instituições, períodos, tecnologias e links foram preservados. Os rótulos de navegação e tema já descreviam suas ações e foram mantidos. “Ocultar detalhes” substitui “Recolher card” para evitar um termo de implementação no controle.

## Fontes e limites

- `src/data/portfolio.ts`: fonte única dos dados exibidos; agora inclui a apresentação e a biografia em `profile`.
- `docs/personal/Curriculo Rodrigo Vieira 2026.pdf`: cargos, responsabilidades e tecnologias.
- `docs/personal/Profile.pdf`: contexto dos projetos, trajetória em testes e descrição dos cálculos na experiência da QUAY.
- `docs/projects/meu-dinheiro.md`: monografia e arquivos públicos que sustentam o TCC.
- O contexto do Wpp Discreto já consolidado nos dados permanece válido.

Os PDFs apresentam diferenças de período para QUAY e LIPCAT. Esta revisão de texto mantém as datas e a classificação já consolidadas em `portfolio.ts`; não resolve divergências documentais por inferência. Não usa durações relativas de experiência presentes no perfil exportado.

O formulário continua usando `mailto:`, sem backend ou envio pelo site. A alteração das mensagens não amplia suas garantias de funcionamento.

Após a revisão editorial, Rodrigo confirmou que o LIPCAT é um projeto freelance para um laboratório de análises da UFRJ. A classificação e o resumo foram atualizados na fonte de dados; o link público leva ao site em produção, sem divulgar o código.

Na revisão seguinte, a abertura passou a concentrar o foco técnico. Sobre mim resume a passagem de testes para frontend, o trabalho até produção e a orientação de juniores. A experiência na Hitss separa a estrutura das microaplicações, as integrações e a biblioteca de componentes. Os projetos usam capturas reais nos detalhes e a lista de arquivos do TCC fica em uma abertura própria, com acesso ao repositório também no resumo.
