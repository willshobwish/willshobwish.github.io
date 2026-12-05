import { Component, input, signal } from '@angular/core';
import { ResearchProject } from '../../data/portfolio-content';
import { LatexText } from '../latex-text/latex-text';
import { TagList } from '../tag-list/tag-list';
import { WorkCitation } from '../work-citation/work-citation';

@Component({
  selector: 'app-research-card',
  imports: [LatexText, TagList, WorkCitation],
  styles: ':host { display: block; }',
  template: `
    <article class="research-item" [id]="project().id">
      <div class="list-row research-row">
        <span class="research-year">{{ project().year }}</span>
        <div>
          <h2 class="text-xl font-semibold tracking-tight text-ink md:text-2xl">{{ project().title }}</h2>
          <p class="mt-3 text-sm text-muted">{{ project().authors.join(' · ') }}</p>
          <p class="mt-3 max-w-2xl leading-7 text-muted"><app-latex-text [text]="project().summary" /></p>
          <p class="mt-4 text-sm text-muted">{{ project().event }}</p>
          <app-tag-list class="mt-4 block" [tags]="project().tags" />
        </div>
        <div class="flex flex-col items-start gap-4">
          <a class="text-link" [href]="project().source" target="_blank" rel="noopener noreferrer"
             [attr.aria-label]="'Ver cronograma da pesquisa: ' + project().title">Ver registro <span aria-hidden="true">↗</span></a>
          <button class="text-link" type="button" [attr.aria-expanded]="expanded()"
                  [attr.aria-controls]="'citation-' + project().id" (click)="expanded.set(!expanded())">
            {{ expanded() ? 'Ocultar citação' : 'Citar trabalho' }}
          </button>
        </div>
      </div>
      @if (expanded()) {
        <div class="pb-8 md:pl-[122px]" [id]="'citation-' + project().id">
          <app-work-citation [project]="project()" />
        </div>
      }
    </article>
  `,
})
export class ResearchCard {
  readonly project = input.required<ResearchProject>();
  readonly expanded = signal(false);
}
