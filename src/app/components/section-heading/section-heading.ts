import { Component, input } from '@angular/core';
import { LinkIcon, type LinkIconName } from '../link-icon/link-icon';

@Component({
  selector: 'app-section-heading',
  imports: [LinkIcon],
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
            <app-link-icon [name]="linkIcon()" /> {{ linkLabel() }}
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
  readonly linkIcon = input<LinkIconName>('external');
  readonly linkUrl = input<string>();
}
