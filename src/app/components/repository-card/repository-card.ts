import { Component, input } from '@angular/core';
import { Repository } from '../../data/portfolio-content';
import { LatexText } from '../latex-text/latex-text';
import { LinkIcon } from '../link-icon/link-icon';
import { TagList } from '../tag-list/tag-list';

@Component({
  selector: 'app-repository-card',
  imports: [LatexText, TagList, LinkIcon],
  styles: ':host { display: block; }',
  template: `
    <article class="list-row">
      <div>
        <h2 class="text-xl font-semibold tracking-tight text-ink md:text-2xl">{{ repository().title }}</h2>
        <p class="mt-2 text-sm text-muted">{{ repository().name }}</p>
      </div>
      <div>
        <p class="leading-7 text-muted"><app-latex-text [text]="repository().summary" /></p>
        <app-tag-list class="mt-4 block" [tags]="repository().tags" />
      </div>
      <a class="text-link self-start" [href]="repository().url" target="_blank" rel="noopener noreferrer"
         [attr.aria-label]="'Abrir repositório ' + repository().name">
        <app-link-icon name="github" /> Repositório
      </a>
    </article>
  `,
})
export class RepositoryCard {
  readonly repository = input.required<Repository>();
}
