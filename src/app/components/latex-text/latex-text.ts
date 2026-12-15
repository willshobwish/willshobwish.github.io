import { Component, computed, input } from '@angular/core';
import { LatexFragment } from '../latex-fragment/latex-fragment';

interface Segment {
  kind: 'text' | 'math';
  value: string;
  displayMode: boolean;
}

function splitLatex(text: string): Segment[] {
  const segments: Segment[] = [];
  const pattern = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let position = 0;

  for (const match of text.matchAll(pattern)) {
    if (match.index > position) segments.push({ kind: 'text', value: text.slice(position, match.index), displayMode: false });
    segments.push({ kind: 'math', value: match[1] ?? match[2], displayMode: match[1] !== undefined });
    position = match.index + match[0].length;
  }

  if (position < text.length) segments.push({ kind: 'text', value: text.slice(position), displayMode: false });
  return segments;
}

@Component({
  selector: 'app-latex-text',
  imports: [LatexFragment],
  template: `
    @for (segment of segments(); track $index) {
      @if (segment.kind === 'math') {
        <app-latex-fragment [tex]="segment.value" [displayMode]="segment.displayMode" />
      } @else {
        {{ segment.value }}
      }
    }
  `,
})
export class LatexText {
  readonly text = input.required<string>();
  readonly segments = computed(() => splitLatex(this.text()));
}
