import type { LinkIconName } from '../components/link-icon/link-icon';

export interface ExternalLink {
  label: string;
  url: string;
  icon: LinkIconName;
}

interface Proceedings {
  title: string;
  publisher?: string;
  volume?: string;
  publication?: {
    date: string;
    issn: string;
    pdfUrl: string;
  };
}

interface ResearchWork {
  id: string;
  year: string;
  title: string;
  summary?: string;
  authors: string[];
  event: string;
  tags: string[];
  citationKey: string;
  proceedings: Proceedings;
  presentationSource?: string;
}

export interface ResearchProject extends Omit<ResearchWork, 'citationKey' | 'proceedings' | 'presentationSource'> {
  location: string;
  bibtex: string;
  proceedings?: Proceedings;
  source?: string;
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

const medicalImageChanges2025: ResearchWork = {
  id: 'alteracoes-imagens-medicas-2025',
  year: '2025',
  title: 'Avaliação do impacto de alterações em imagens médicas na classificação com redes neurais profundas',
  authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler', 'A. O. Artero'],
  event: 'Encontro Nacional de Ensino, Pesquisa e Extensão',
  tags: ['Imagens médicas', 'Aprendizado profundo'],
  citationKey: 'murayama2025alteracoes',
  proceedings: { title: 'Anais do ENEPE 2025' },
};

const medicalImageDiagnosis2025: ResearchWork = {
  id: 'diagnosticos-imagens-medicas-2025',
  year: '2025',
  title: 'Análise de redes neurais convolucionais, otimizadores e técnicas de data augmentation em diagnósticos de imagens médicas',
  authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler'],
  event: 'XXXVII Congresso de Iniciação Científica e Tecnológica da Unesp',
  tags: ['Imagens médicas', 'CNN', 'Data augmentation'],
  citationKey: 'murayama2025diagnosticos',
  proceedings: {
    title: 'Anais do XXXVII Congresso de Iniciação Científica da Unesp: "Ciência e liberdade de pensamento em uma época de extremos"',
    publisher: 'Even3',
    publication: {
      date: '2026-02-27',
      issn: '2178-860X',
      pdfUrl: 'https://static.even3.com/formulario-inscricao/resumo-cic-v3.824cd8e64b1946b3a9f4.pdf?v=639329560367391970',
    },
  },
};

const dataAugmentation2024: ResearchWork = {
  id: 'aumento-de-dados-2024',
  year: '2024',
  title: 'O impacto do uso de técnicas de aumento de dados para o treinamento de redes neurais convolucionais na precisão de classificação de imagens',
  summary: 'Investigação do impacto de técnicas de aumento de dados no treinamento de CNNs e na precisão da classificação de imagens.',
  authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler'],
  event: 'XXXVI Congresso de Iniciação Científica',
  tags: ['Visão computacional', 'CNN', 'Data augmentation'],
  citationKey: 'murayama2024aumentodados',
  proceedings: {
    title: 'Anais do XXXVI Congresso de Iniciação Científica da Unesp: "Ciência em tempos de crise climática e social"',
    publisher: 'Even3',
    volume: '36',
    publication: {
      date: '2024-11-11',
      issn: '2178-860X',
      pdfUrl: 'https://static.even3.com/anais/1012452.pdf?v=639329560326454240',
    },
  },
  presentationSource: 'https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/cronograma-de-apresentacoes.pdf#page=26',
};

const imagePreprocessing2023: ResearchWork = {
  id: 'pre-processamento-2023',
  year: '2023',
  title: 'Análise do impacto do pré-processamento de imagens no resultado da classificação realizada por redes neurais convolucionais',
  summary: 'Estudo de como o pré-processamento de imagens influencia os resultados de classificação obtidos com redes neurais convolucionais.',
  authors: ['Willian Yoshio Murayama', 'Danilo Medeiros Eler'],
  event: 'XXXV Congresso de Iniciação Científica da Unesp',
  tags: ['Processamento de imagens', 'Aprendizado de máquina'],
  citationKey: 'murayama2023preprocessamento',
  proceedings: {
    title: 'Anais do XXXV Congresso de Iniciação Científica da Unesp Desafios na produção do conhecimento: democratização e diversidade',
    publisher: 'Even3',
    volume: '35',
    publication: {
      date: '2023-11-30',
      issn: '2178-860X',
      pdfUrl: 'https://static.even3.com/anais/794157.pdf?v=639329560073157778',
    },
  },
  presentationSource: 'https://www.fct.unesp.br/Home/Pesquisa/congriniciacaocientifica/eventos.fct.unesp.br_organizador_trabalhocientifico__impressaoapresentacaodetrabalhos_.pdf#page=6',
};

function researchRecord(work: ResearchWork, kind: 'publication' | 'presentation'): ResearchProject {
  const { citationKey, proceedings, presentationSource, ...project } = work;
  const isPresentation = kind === 'presentation';
  const publication = isPresentation ? undefined : proceedings.publication;
  const location = 'Presidente Prudente';
  const type = isPresentation ? 'unpublished' : 'inproceedings';
  const key = isPresentation ? citationKey : `${citationKey}anais`;
  const fields = {
    author: project.authors.join(' and '),
    title: project.title,
    year: publication?.date.slice(0, 4) ?? project.year,
    language: 'pt-BR',
    eventtitle: project.event,
    ...(isPresentation
      ? {
          venue: location,
          note: `Apresentação no ${project.event}, ${location}`,
          url: presentationSource,
        }
      : {
          booktitle: proceedings.title,
          address: location,
          publisher: proceedings.publisher,
          volume: proceedings.volume,
          date: publication?.date,
          eventdate: publication ? project.year : undefined,
          issn: publication?.issn,
          url: publication?.pdfUrl,
        }),
  };
  const bibtexFields = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([field, value]) => `  ${field} = {${value}}`)
    .join(',\n');

  return {
    ...project,
    id: isPresentation ? project.id : `${project.id}-publicacao`,
    location,
    bibtex: `@${type}{${key},\n${bibtexFields}\n}`,
    proceedings: isPresentation ? undefined : proceedings,
    source: isPresentation ? presentationSource : undefined,
  };
}

export const researchGroups = [
  {
    title: 'Trabalhos completos publicados em anais de congressos',
    projects: [researchRecord(medicalImageChanges2025, 'publication')],
  },
  {
    title: 'Resumos publicados em anais de congressos',
    projects: [
      researchRecord(medicalImageDiagnosis2025, 'publication'),
      researchRecord(dataAugmentation2024, 'publication'),
      researchRecord(imagePreprocessing2023, 'publication'),
    ],
  },
  {
    title: 'Apresentações de trabalho',
    projects: [
      medicalImageDiagnosis2025,
      medicalImageChanges2025,
      dataAugmentation2024,
      imagePreprocessing2023,
    ].map((work) => researchRecord(work, 'presentation')),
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
      { label: 'Ver repositório', url: 'https://github.com/willshobwish/course-secompp-latex', icon: 'github' },
      { label: 'Acessar materiais', url: 'https://drive.google.com/drive/folders/1seCvk9jt43KGnZhxuGWHIp3B_tUcECnh', icon: 'drive' },
    ],
  },
  {
    eyebrow: 'Minicurso · SECOMPP', title: 'Introdução à impressão 3D',
    summary: 'Um percurso prático da obtenção do modelo tridimensional ao fatiamento e à impressão.',
    links: [{ label: 'Acessar materiais', url: 'https://drive.google.com/drive/folders/1d9eahrz5r2wKdBADLyAwNc5qTz3RlKKT', icon: 'drive' }],
  },
  {
    eyebrow: 'Material aberto', title: 'Modelos acadêmicos em LaTeX',
    summary: 'Templates para trabalhos acadêmicos, incluindo o modelo de TCC da FCT Unesp.',
    links: [{ label: 'Explorar modelos', url: 'https://github.com/willshobwish/modelos-de-trabalho-latex', icon: 'github' }],
  },
];
