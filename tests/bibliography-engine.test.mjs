import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { researchGroups } from '../src/app/data/portfolio-content.ts';
import { formatBibliography } from '../src/app/tools/bibliography-engine.ts';

const [, abstracts, presentations] = researchGroups;
const [work2025, work2024, work2023] = abstracts.projects;
const [presentation] = presentations.projects;

test('formats BibTeX as APA', async () => {
  const result = await formatBibliography(work2024.bibtex, 'apa');
  assert.equal(result.count, 1);
  assert.match(result.text, /Murayama, W\. Y\./);
  assert.match(result.text, /impacto do uso de técnicas de aumento de dados/i);
  assert.match(result.html, /csl-entry/);
});

test('formats publications and presentations as ABNT with the bundled CSL files', async (t) => {
  t.mock.method(globalThis, 'fetch', async (path) => {
    const content = await readFile(new URL(`../public/${path}`, import.meta.url), 'utf8');
    return new Response(content, { status: 200 });
  });

  const publicationResult = await formatBibliography(work2023.bibtex, 'abnt');
  assert.equal(publicationResult.count, 1);
  assert.match(publicationResult.text, /MURAYAMA, Willian Yoshio/);
  assert.match(publicationResult.text, /2023/);
  assert.match(publicationResult.text, /XXXV CONGRESSO DE INICIAÇÃO CIENTÍFICA DA UNESP/);
  assert.match(publicationResult.text, /Anais do XXXV Congresso/);
  assert.match(publicationResult.text, /Even3/);
  assert.match(publicationResult.text, /v\. 35/);

  const delayedPublicationResult = await formatBibliography(work2025.bibtex, 'abnt');
  assert.match(delayedPublicationResult.text, /DA UNESP, 2025\. Anais/);
  assert.match(delayedPublicationResult.text, /27 fev\. 2026/);
  assert.match(delayedPublicationResult.text, /static\.even3\.com\/formulario-inscricao\//);
  assert.match(work2025.bibtex, /issn = \{2178-860X\}/);

  const presentationResult = await formatBibliography(presentation.bibtex, 'abnt', { presentation: true });
  assert.match(presentationResult.text, /XXXVII Congresso de Iniciação Científica e Tecnológica da Unesp/);
  assert.match(presentationResult.text, /Presidente Prudente/);
  assert.match(presentationResult.text, /Apresentação em congresso/);
  assert.doesNotMatch(presentationResult.text, /Anais/);
});

test('formats a congress presentation in APA and Vancouver', async () => {
  for (const style of ['apa', 'vancouver']) {
    const result = await formatBibliography(presentation.bibtex, style, { presentation: true });
    assert.equal(result.count, 1);
    assert.match(result.text, /XXXVII Congresso de Iniciação Científica e Tecnológica da Unesp/);
    assert.match(result.text, /Presidente Prudente/);
    assert.match(result.text, /Conference presentation/);
    assert.doesNotMatch(result.text, /Anais|Unpublished manuscript/);
  }
});

test('rejects input without BibTeX entries', async () => {
  await assert.rejects(formatBibliography('um texto qualquer', 'apa'), /BibTeX/);
});
