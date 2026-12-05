import { Component } from '@angular/core';
import { researchProjects } from '../../data/portfolio-content';
import { ResearchCard } from '../research-card/research-card';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-research-section',
  imports: [ResearchCard, SectionHeading],
  template: `
    <section class="shell section-space">
      <app-section-heading
        eyebrow="Pesquisa"
        [headingLevel]="1"
        title="Iniciação científica"
        description="Apresentações do Congresso de Iniciação Científica da Unesp na FCT Presidente Prudente. Cada registro traz a referência em ABNT, APA, Vancouver ou BibTeX."
      />
      <div class="mt-11 border-t border-line">
        @for (project of projects; track project.id) {
          <app-research-card [project]="project" />
        }
      </div>
    </section>
  `,
})
export class ResearchSection {
  readonly projects = researchProjects;
}
