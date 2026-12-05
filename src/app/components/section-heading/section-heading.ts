import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <div class="section-heading">
      <div>
        <p class="section-kicker">{{ eyebrow() }}</p>
        @if (headingLevel() === 1) {
          <h1 class="section-title mt-4">{{ title() }}</h1>
        } @else {
          <h2 class="section-title mt-4">{{ title() }}</h2>
        }
      </div>
      <div class="section-intro">
        <p>{{ description() }}</p>
        @if (linkUrl()) {
          <a class="text-link mt-4 inline-flex" [href]="linkUrl()" target="_blank" rel="noopener noreferrer">
            {{ linkLabel() }} <span aria-hidden="true">↗</span>
          </a>
        }
      </div>
    </div>
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly headingLevel = input<1 | 2>(2);
  readonly linkLabel = input<string>();
  readonly linkUrl = input<string>();
}
