import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from './components/site-footer/site-footer';
import { SiteHeader } from './components/site-header/site-header';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteHeader, RouterOutlet, SiteFooter],
  templateUrl: './app.html',
})
export class App {
  skipToContent(): void {
    document.getElementById('conteudo')?.focus();
  }
}
