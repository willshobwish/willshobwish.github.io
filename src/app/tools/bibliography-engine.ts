import { Cite, plugins } from '@citation-js/core';
import '@citation-js/plugin-bibtex';
import '@citation-js/plugin-csl';

export type BibliographyStyle = 'abnt' | 'apa' | 'vancouver';

export interface BibliographyResult {
  html: string;
  text: string;
  count: number;
}

let abntReady: Promise<void> | undefined;

async function registerAbntStyle(): Promise<void> {
  abntReady ??= (async () => {
    const [styleResponse, localeResponse] = await Promise.all([
      fetch('csl/abnt.csl'),
      fetch('csl/locales-pt-BR.xml'),
    ]);
    if (!styleResponse.ok || !localeResponse.ok) {
      throw new Error('Não foi possível carregar o estilo ABNT. Tente novamente.');
    }

    const [style, locale] = await Promise.all([styleResponse.text(), localeResponse.text()]);
    const config = plugins.config.get('@csl');
    config.styles.add('abnt', style);
    config.locales.add('pt-BR', locale);
  })().catch((error) => {
    abntReady = undefined;
    throw error;
  });
  return abntReady;
}

export async function formatBibliography(
  input: string,
  style: BibliographyStyle,
  { presentation = false }: { presentation?: boolean } = {},
): Promise<BibliographyResult> {
  if (!input.trim()) throw new Error('Cole ao menos uma entrada BibTeX.');
  if (input.length > 50_000) throw new Error('O arquivo BibTeX é grande demais para esta prévia.');
  if (!/^\s*@/m.test(input)) throw new Error('O conteúdo precisa ter entradas BibTeX iniciadas por @.');
  if (style === 'abnt') await registerAbntStyle();

  const cite = new Cite(input);
  if (cite.data.length === 0) throw new Error('Nenhuma entrada BibTeX foi encontrada.');
  if (presentation) {
    for (const entry of cite.data) {
      entry.type = 'speech';
      entry.genre = style === 'abnt' ? 'Apresentação em congresso' : 'Conference presentation';
    }
  }

  const options = { style, lang: style === 'abnt' ? 'pt-BR' : 'en-US' };
  return {
    html: cite.format('bibliography', { ...options, format: 'html' }),
    text: cite.format('bibliography', { ...options, format: 'text' }).trim(),
    count: cite.data.length,
  };
}
