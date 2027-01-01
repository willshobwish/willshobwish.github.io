import { DatePipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { ResearchProject } from '../../data/portfolio-content';
import { LatexText } from '../latex-text/latex-text';
import { LinkIcon } from '../link-icon/link-icon';
import { TagList } from '../tag-list/tag-list';
import { WorkCitation } from '../work-citation/work-citation';

@Component({
  selector: 'app-research-card',
  imports: [DatePipe, LatexText, TagList, WorkCitation, LinkIcon],
  styles: ':host { display: block; }',
  template: `
    <article class="research-item" [id]="project().id">
      <div class="list-row research-row">
        <span class="research-year">{{ project().year }}</span>
        <div>
          <h3 class="text-xl font-semibold tracking-tight text-ink md:text-2xl">{{ project().title }}</h3>
          <p class="mt-3 text-sm text-muted">{{ project().authors.join(' · ') }}</p>
          <p class="mt-4 text-sm text-muted">{{ project().event }} · {{ project().location }}</p>
          @if (project().proceedings; as proceedings) {
            <p class="mt-2 text-sm text-muted">
              <cite>{{ proceedings.title }}</cite>
              @if (proceedings.publisher) { · {{ proceedings.publisher }} }
              @if (proceedings.volume) { · v. {{ proceedings.volume }} }
            </p>
            @if (proceedings.publication; as publication) {
              <p class="mt-2 text-sm text-muted">
                Publicado em <time [attr.datetime]="publication.date">{{ publication.date | date: 'dd/MM/yyyy' }}</time>
                · ISSN {{ publication.issn }}
              </p>
            }
            @if (project().summary; as summary) {
              <p class="mt-3 max-w-2xl leading-7 text-muted"><app-latex-text [text]="summary" /></p>
            }
            <app-tag-list class="mt-4 block" [tags]="project().tags" />
          }
        </div>
        <div class="flex flex-col items-start gap-4">
          @if (project().proceedings?.publication?.pdfUrl; as pdfUrl) {
            <a class="text-link" [href]="pdfUrl" target="_blank" rel="noopener noreferrer"
               [attr.aria-label]="'Ver PDF de ' + project().title"><app-link-icon name="document" /> Ver PDF</a>
          }
          @if (project().source; as source) {
            <a class="text-link" [href]="source" target="_blank" rel="noopener noreferrer"
               [attr.aria-label]="'Ver cronograma da apresentação: ' + project().title"><app-link-icon name="calendar" /> Ver cronograma</a>
          }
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
