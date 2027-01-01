import { Component, input } from '@angular/core';
import { Resource } from '../../data/portfolio-content';
import { LatexText } from '../latex-text/latex-text';
import { LinkIcon } from '../link-icon/link-icon';

@Component({
  selector: 'app-resource-card',
  imports: [LatexText, LinkIcon],
  styles: ':host { display: block; }',
  template: `
    <article class="list-row">
      <div>
        <p class="list-label">{{ resource().eyebrow }}</p>
        <h2 class="mt-2 text-xl font-semibold tracking-tight text-ink md:text-2xl">{{ resource().title }}</h2>
      </div>
      <p class="leading-7 text-muted"><app-latex-text [text]="resource().summary" /></p>
      <div class="flex flex-col items-start gap-3">
        @for (link of resource().links; track link.url) {
          <a class="text-link" [href]="link.url" target="_blank" rel="noopener noreferrer">
            <app-link-icon [name]="link.icon" /> {{ link.label }}
          </a>
        }
      </div>
    </article>
  `,
})
export class ResourceCard {
  readonly resource = input.required<Resource>();
}
