import { Component, input, OnInit, signal } from '@angular/core';
import type { ResearchProject } from '../../data/portfolio-content';
import type { BibliographyStyle } from '../../tools/bibliography-engine';
import { LinkIcon } from '../link-icon/link-icon';

type CitationFormat = BibliographyStyle | 'bibtex';

@Component({
  selector: 'app-work-citation',
  imports: [LinkIcon],
  template: `
    <div class="citation-box" [attr.aria-label]="'Como citar: ' + project().title">
      <div class="citation-controls">
        <div>
          <label class="tool-label" [for]="'format-' + project().id">Formato</label>
          <select class="tool-input tool-select" [id]="'format-' + project().id" [value]="format()" (change)="changeFormat($event)">
            <option value="abnt">ABNT</option>
            <option value="apa">APA 7ª edição</option>
            <option value="vancouver">Vancouver</option>
            <option value="bibtex">BibTeX</option>
          </select>
        </div>
        <button class="text-link" type="button" [disabled]="loading() || !!error()" (click)="copy()">
          {{ copied() ? 'Copiado' : 'Copiar' }}
        </button>
      </div>
      <div class="citation-output" aria-live="polite">
        @if (format() === 'bibtex') {
          <pre>{{ project().bibtex }}</pre>
        } @else if (loading()) {
          <p class="text-sm text-muted">Formatando referência…</p>
        } @else if (error()) {
          <p class="tool-error" role="alert">{{ error() }}</p>
        } @else {
          <div class="bibliography-output" [innerHTML]="html()"></div>
        }
      </div>
      @if (format() !== 'bibtex') {
        <p class="tool-footnote mt-4">
          @if (format() === 'abnt') { Confira o estilo exigido pela sua instituição. }
          Estilo CSL do projeto <a href="https://citationstyles.org/" target="_blank" rel="noopener noreferrer">Citation Style Language <app-link-icon name="external" /></a>.
        </p>
      }
    </div>
  `,
})
export class WorkCitation implements OnInit {
  readonly project = input.required<ResearchProject>();
  readonly format = signal<CitationFormat>('abnt');
  readonly html = signal('');
  readonly text = signal('');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly copied = signal(false);

  private revision = 0;

  ngOnInit(): void {
    void this.updateCitation();
  }

  changeFormat(event: Event): void {
    this.format.set((event.target as HTMLSelectElement).value as CitationFormat);
    void this.updateCitation();
  }

  async copy(): Promise<void> {
    const content = this.format() === 'bibtex' ? this.project().bibtex : this.text();
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      this.copied.set(true);
    } catch {
      this.error.set('Não foi possível copiar automaticamente. Selecione o texto para copiá-lo.');
    }
  }

  private async updateCitation(): Promise<void> {
    const revision = ++this.revision;
    this.copied.set(false);
    this.error.set('');
    if (this.format() === 'bibtex') {
      this.loading.set(false);
      return;
    }

    this.loading.set(true);
    try {
      const { formatBibliography } = await import('../../tools/bibliography-engine');
      const project = this.project();
      const result = await formatBibliography(project.bibtex, this.format() as BibliographyStyle, {
        presentation: !project.proceedings,
      });
      if (revision !== this.revision) return;
      this.html.set(result.html);
      this.text.set(result.text);
    } catch (error) {
      if (revision !== this.revision) return;
      this.error.set(error instanceof Error ? error.message : 'Não foi possível formatar a referência.');
    } finally {
      if (revision === this.revision) this.loading.set(false);
    }
  }
}
