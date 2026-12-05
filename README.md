# Portfólio — Willian Murayama

Portfólio pessoal em Angular e Tailwind CSS. Apresenta trabalhos de iniciação científica, repositórios, minicursos e materiais em páginas próprias. O conteúdo é estático e pode ser atualizado em `src/app/data/portfolio-content.ts`.

## Desenvolvimento

```bash
npm install
npm start
```

Acesse `http://localhost:4200/`. As rotas usam fragmentos (`/#/trabalhos`, `/#/projetos`, `/#/minicursos`) para funcionar também após atualizar uma página publicada no GitHub Pages.

## Conteúdo e componentes

Cada trabalho em `researchProjects` reúne título, autores, resumo, evento, link para a fonte e uma entrada `bibtex`. O componente `app-research-card` exibe os dados e abre `app-work-citation`, no qual o visitante pode escolher ABNT, APA, Vancouver ou copiar o BibTeX. As duas entradas atuais descrevem **apresentações registradas nos cronogramas** do Congresso de Iniciação Científica da Unesp; não afirmam publicação em anais ou periódico.

Para inserir fórmulas em textos escritos no próprio site, use `app-latex-text` com `$...$` para matemática em linha ou `$$...$$` para um bloco. `app-latex-fragment` renderiza cada expressão com KaTeX. Isso serve para descrições e futuras postagens; não compila documentos `.tex` nem oferece um editor ao visitante.

As páginas são carregadas por rota sob demanda. O JavaScript do KaTeX é carregado quando uma expressão aparece; Citation.js é carregado quando uma pessoa abre a opção **Citar trabalho**. A folha de estilos e as fontes locais do KaTeX ficam em `public/katex/`, com a licença MIT.

As referências usam [Citation.js](https://citation.js.org/) e estilos [CSL](https://citationstyles.org/). A formatação acontece no navegador.

A página `/#/licencas` lista as licenças dos pacotes registrados em `package-lock.json`, incluindo dependências indiretas e de desenvolvimento. Após atualizar as dependências, execute `npm run licenses:update` para regenerar `src/app/data/package-licenses.ts`.

O estilo ABNT em `public/csl/abnt.csl` vem do [repositório de estilos CSL](https://github.com/citation-style-language/styles/blob/master/associacao-brasileira-de-normas-tecnicas.csl), e a localização `pt-BR` em `public/csl/locales-pt-BR.xml` vem do [repositório de localizações CSL](https://github.com/citation-style-language/locales/blob/master/locales-pt-BR.xml). Ambos preservam os créditos dos autores e usam a licença [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Confira a referência gerada conforme as exigências da publicação ou instituição de destino.

## Verificação

```bash
npm run build
npm test -- --watch=false
npm run test:tools
```

O build de produção é gerado em `dist/willshobwish.github.io/browser/`.


