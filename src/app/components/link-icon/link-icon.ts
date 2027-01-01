import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type LinkIconName =
  | 'mail' | 'github' | 'orcid' | 'lattes' | 'drive'
  | 'document' | 'calendar' | 'license' | 'package'
  | 'external' | 'forward' | 'back';

@Component({
  selector: 'app-link-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host { display: inline-block; width: 1em; height: 1em; flex: none; vertical-align: -.125em; }
    svg { display: block; width: 100%; height: 100%; }
  `,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @switch (name()) {
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        }
        @case ('github') {
          <path fill="currentColor" stroke="none" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
        }
        @case ('orcid') {
          <circle cx="12" cy="12" r="10" />
          <path d="M7.5 11v5m0-8v.1M11 8h2.5a4 4 0 0 1 0 8H11Z" />
        }
        @case ('lattes') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10" r="1.5" />
          <path d="M6 15a2.5 2.5 0 0 1 5 0m3-5h4m-4 4h4" />
        }
        @case ('drive') {
          <path d="M9 3h6l8 14-3 4H4l-3-4L9 3Zm0 0 8 14m-13 4 8-14M1 17h22" />
        }
        @case ('document') {
          <path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6" />
        }
        @case ('calendar') {
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" />
        }
        @case ('license') {
          <path d="M12 3v18m-5 0h10M4 7h16M6 7l-3 7h6L6 7Zm12 0-3 7h6l-3-7Z" />
        }
        @case ('package') {
          <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 10v8M3 8l9 5 9-5M7.5 5.5l9 5" />
        }
        @case ('external') {
          <path d="M13 4h7v7m0-7-9 9m6 0v7H4V7h7" />
        }
        @case ('forward') {
          <path d="M4 12h15m-6-6 6 6-6 6" />
        }
        @case ('back') {
          <path d="M20 12H5m6-6-6 6 6 6" />
        }
      }
    </svg>
  `,
})
export class LinkIcon {
  readonly name = input.required<LinkIconName>();
}
