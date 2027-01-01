import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AboutSection } from '../../components/about-section/about-section';
import { ContactSection } from '../../components/contact-section/contact-section';
import { HeroSection } from '../../components/hero-section/hero-section';
import { LinkIcon } from '../../components/link-icon/link-icon';
import { SectionHeading } from '../../components/section-heading/section-heading';

@Component({
  selector: 'app-home-page',
  imports: [AboutSection, ContactSection, HeroSection, RouterLink, SectionHeading, LinkIcon],
  template: `
    <app-hero-section />
    <app-about-section />
    <section class="shell section-space">
      <app-section-heading
        eyebrow="Conteúdo"
        title="Explore o portfólio"
        description="Trabalhos acadêmicos, projetos de código aberto e materiais de minicursos em páginas próprias."
      />
      <div class="mt-11 border-t border-line">
        @for (item of pages; track item.path) {
          <a class="page-link-row" [routerLink]="item.path">
            <span class="text-xl font-semibold tracking-tight text-ink md:text-2xl">{{ item.title }}</span>
            <span class="text-muted">{{ item.description }}</span>
            <span class="text-accent"><app-link-icon name="forward" /></span>
          </a>
        }
      </div>
    </section>
    <app-contact-section />
  `,
})
export class HomePage {
  readonly pages = [
    { path: '/trabalhos', title: 'Trabalhos acadêmicos', description: 'Publicações e apresentações em congressos' },
    { path: '/projetos', title: 'Projetos', description: 'Repositórios de código aberto em destaque' },
    { path: '/minicursos', title: 'Minicursos e materiais', description: 'Aulas e recursos para a comunidade acadêmica' },
  ];
}
