import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { researchProjects } from '../src/app/data/portfolio-content.ts';
import { formatBibliography } from '../src/app/tools/bibliography-engine.ts';

const [work2024, work2023] = researchProjects;

test('formats BibTeX as APA', async () => {
  const result = await formatBibliography(work2024.bibtex, 'apa');
  assert.equal(result.count, 1);
  assert.match(result.text, /Murayama, W\. Y\./);
  assert.match(result.text, /impacto do uso de técnicas de aumento de dados/i);
  assert.match(result.html, /csl-entry/);
});

test('formats BibTeX as ABNT with the bundled CSL files', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (path) => {
    const content = await readFile(new URL(`../public/${path}`, import.meta.url), 'utf8');
    return new Response(content, { status: 200 });
  };
  try {
    const result = await formatBibliography(work2023.bibtex, 'abnt');
    assert.equal(result.count, 1);
    assert.match(result.text, /MURAYAMA, Willian Yoshio/);
    assert.match(result.text, /2023/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('rejects input without BibTeX entries', async () => {
  await assert.rejects(formatBibliography('um texto qualquer', 'apa'), /BibTeX/);
});
