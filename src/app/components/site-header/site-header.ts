import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LinkIcon } from '../link-icon/link-icon';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, LinkIcon],
  template: `
    <header class="site-header">
      <div class="shell flex items-center justify-between gap-5 py-5">
        <a class="brand" routerLink="/" aria-label="Willian Murayama, início">Willian Murayama</a>
        <nav class="hidden items-center gap-7 text-sm md:flex" aria-label="Navegação principal">
          @for (link of links; track link.path) { <a [routerLink]="link.path" routerLinkActive="current-link" [routerLinkActiveOptions]="{ exact: true }">{{ link.label }}</a> }
        </nav>
        <a class="header-contact" href="mailto:contato.willian.murayama@gmail.com"><app-link-icon name="mail" /> E-mail</a>
      </div>
      <nav class="mobile-nav shell md:hidden" aria-label="Navegação principal em telas pequenas">
        @for (link of links; track link.path) { <a [routerLink]="link.path" routerLinkActive="current-link" [routerLinkActiveOptions]="{ exact: true }">{{ link.label }}</a> }
      </nav>
    </header>
  `,
})
export class SiteHeader {
  readonly links = [
    { label: 'Início', path: '/' },
    { label: 'Trabalhos', path: '/trabalhos' },
    { label: 'Projetos', path: '/projetos' },
    { label: 'Minicursos', path: '/minicursos' },
  ];
}
