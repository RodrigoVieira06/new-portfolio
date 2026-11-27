# Meu Dinheiro: fontes do case

O portfólio apresenta o aplicativo de finanças pessoais desenvolvido por Rodrigo Vieira Lima como TCC de Análise e Desenvolvimento de Sistemas da FAETERJ-Rio em 2022.

## Fontes consultadas

- Monografia fornecida por Rodrigo: “Sistema de controle financeiro pessoal: aplicativo de gerenciamento de finanças pessoais em Flutter” (2022). As páginas citadas abaixo usam a numeração impressa do trabalho.
- Contexto da planilha do autor: introdução e resultados, pp. 1 e 82.
- Flutter, Firebase, Modular e Triple: pp. 7–15.
- Painel e resumo mensal: pp. 70–71.
- Movimentações, categorias, cartões e gráficos: pp. 73–80.
- [Dependências no pubspec.yaml](https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/pubspec.yaml).
- [Rotas e módulos](https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/core/module/app_module.dart).
- [Cálculos do painel](https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/screens/home/stores/visaogeral_store.dart).
- [Persistência de movimentações](https://github.com/RodrigoVieira06/projeto-controle-financeiro/blob/master/lib/services/movimentacoes_service.dart).
- Captura do painel extraída da figura 8 da monografia, publicada como `src/assets/projects/meu-dinheiro-painel.webp`.
- Logo completa fornecida por Rodrigo, preservada em `src/assets/projects/meu-dinheiro.png` (393 × 357).

## Limites da apresentação

Rodrigo confirmou que o código é público e que não há build em produção. O acesso principal leva ao GitHub, acompanhado de links para arquivos que permitem examinar a implementação sem executar o aplicativo. O portfólio não anuncia demo, download ou publicação em lojas.

A monografia lista funcionalidades futuras nas pp. 83–84, como importação bancária, parcelamento, recuperação de senha e versões Web/Windows estáveis. Esses itens não são apresentados como implementados. Não foram declaradas métricas de adoção ou resultados financeiros.

A monografia foi usada como fonte, sem copiar o PDF para os arquivos públicos do site. O texto e os links exibidos ficam em `src/data/portfolio.ts`; os ajustes específicos do estudo ficam restritos a este projeto.
