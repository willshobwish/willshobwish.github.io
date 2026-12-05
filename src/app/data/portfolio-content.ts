export interface ExternalLink {
  label: string;
  url: string;
}

export interface ResearchProject {
  id: string;
  year: string;
  title: string;
  summary: string;
  authors: string[];
  event: string;
  bibtex: string;
  tags: string[];
  source: string;
}

export interface Repository {
  name: string;
  title: string;
  summary: string;
  tags: string[];
  url: string;
}

export interface Resource {
  eyebrow: string;
  title: string;
  summary: string;
  links: ExternalLink[];
}

export const researchProjects: ResearchProject[] = [
  {
    id: 'aumento-de-dados-2024',
    year: '2024',
    title: 'O impacto do uso de técnicas de aumento de dados para o treinamento de redes neurais convolucionais na precisão de classificação de imagens',
    summary: 'Investigação do impacto de técnicas de aumento de dados no treinamento de CNNs e na precisão da classificação de imagens.',
    authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler'],
    event: 'XXXVI Congresso de Iniciação Científica da Unesp · FCT Presidente Prudente',
    bibtex: `@unpublished{murayama2024aumentodados,
  author = {Murayama, Willian Yoshio and Eler, Danilo Medeiros},
  title = {O impacto do uso de técnicas de aumento de dados para o treinamento de redes neurais convolucionais na precisão de classificação de imagens},
  year = {2024},
  note = {Trabalho apresentado no XXXVI Congresso de Iniciação Científica da Unesp, FCT Presidente Prudente},
  url = {https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/cronograma-de-apresentacoes.pdf}
}`,
    tags: ['Visão computacional', 'CNN', 'Data augmentation'],
    source: 'https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/cronograma-de-apresentacoes.pdf#page=26',
  },
  {
    id: 'pre-processamento-2023',
    year: '2023',
    title: 'Análise do impacto do pré-processamento de imagens no resultado da classificação realizada por redes neurais convolucionais',
    summary: 'Estudo de como o pré-processamento de imagens influencia os resultados de classificação obtidos com redes neurais convolucionais.',
    authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler'],
    event: 'XXXV Congresso de Iniciação Científica da Unesp · FCT Presidente Prudente',
    bibtex: `@unpublished{murayama2023preprocessamento,
  author = {Murayama, Willian Yoshio and Eler, Danilo Medeiros},
  title = {Análise do impacto do pré-processamento de imagens no resultado da classificação realizada por redes neurais convolucionais},
  year = {2023},
  note = {Trabalho apresentado no XXXV Congresso de Iniciação Científica da Unesp, FCT Presidente Prudente},
  url = {https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/eventos.fct.unesp.br_organizador_trabalhocientifico__impressaoapresentacaodetrabalhos_.pdf}
}`,
    tags: ['Processamento de imagens', 'Aprendizado de máquina'],
    source: 'https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/eventos.fct.unesp.br_organizador_trabalhocientifico__impressaoapresentacaodetrabalhos_.pdf#page=6',
  },
];

export const repositories: Repository[] = [
  {
    name: 'modelos-de-trabalho-latex', title: 'Modelos de trabalho em LaTeX',
    summary: 'Modelos acadêmicos em LaTeX, incluindo um modelo de TCC para a FCT Unesp conforme as normas ABNT.',
    tags: ['LaTeX', 'Educação', 'Open source'],
    url: 'https://github.com/willshobwish/modelos-de-trabalho-latex',
  },
  {
    name: 'cacic-fct/event-manager', title: 'Gerenciador de eventos',
    summary: 'Aplicativo de eventos desenvolvido no contexto do centro acadêmico de Ciência da Computação da FCT Unesp.',
    tags: ['TypeScript', 'Comunidade', 'Web'],
    url: 'https://github.com/cacic-fct/event-manager',
  },
  {
    name: 'course-secompp-latex', title: 'Minicurso de LaTeX',
    summary: 'Repositório com o conteúdo do minicurso de introdução ao LaTeX oferecido na SECOMPP.',
    tags: ['LaTeX', 'Minicurso', 'Material aberto'],
    url: 'https://github.com/willshobwish/course-secompp-latex',
  },
];

export const resources: Resource[] = [
  {
    eyebrow: 'Minicurso · SECOMPP', title: 'Introdução ao LaTeX',
    summary: 'Primeiros passos com LaTeX e biblatex para a escrita acadêmica em Ciência da Computação.',
    links: [
      { label: 'Ver repositório', url: 'https://github.com/willshobwish/course-secompp-latex' },
      { label: 'Acessar materiais', url: 'https://drive.google.com/drive/folders/1seCvk9jt43KGnZhxuGWHIp3B_tUcECnh' },
    ],
  },
  {
    eyebrow: 'Minicurso · SECOMPP', title: 'Introdução à impressão 3D',
    summary: 'Um percurso prático da obtenção do modelo tridimensional ao fatiamento e à impressão.',
    links: [{ label: 'Acessar materiais', url: 'https://drive.google.com/drive/folders/1d9eahrz5r2wKdBADLyAwNc5qTz3RlKKT' }],
  },
  {
    eyebrow: 'Material aberto', title: 'Modelos acadêmicos em LaTeX',
    summary: 'Templates para trabalhos acadêmicos, incluindo o modelo de TCC da FCT Unesp.',
    links: [{ label: 'Explorar modelos', url: 'https://github.com/willshobwish/modelos-de-trabalho-latex' }],
  },
];
