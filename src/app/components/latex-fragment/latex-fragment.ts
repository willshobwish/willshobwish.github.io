import { AfterViewInit, Component, ElementRef, input, OnChanges, ViewChild } from '@angular/core';
import { loadLatexRenderer } from '../../tools/latex-renderer';

@Component({
  selector: 'app-latex-fragment',
  host: { '[class.display-math]': 'displayMode()' },
  template: `<span #output>{{ tex() }}</span>`,
})
export class LatexFragment implements AfterViewInit, OnChanges {
  @ViewChild('output', { static: true }) private output?: ElementRef<HTMLElement>;

  readonly tex = input.required<string>();
  readonly displayMode = input(false);
  private revision = 0;

  ngAfterViewInit(): void {
    void this.render();
  }

  ngOnChanges(): void {
    if (this.output) void this.render();
  }

  private async render(): Promise<void> {
    const revision = ++this.revision;
    try {
      const katex = await loadLatexRenderer();
      if (revision !== this.revision || !this.output) return;
      katex.render(this.tex(), this.output.nativeElement, {
        displayMode: this.displayMode(),
        output: 'htmlAndMathml',
        throwOnError: true,
        trust: false,
      });
    } catch {
      if (revision === this.revision && this.output) this.output.nativeElement.textContent = this.tex();
    }
  }
}
