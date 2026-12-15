import { Component } from '@angular/core';
import { researchGroups } from '../../data/portfolio-content';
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
        title="Produção bibliográfica"
        description="Publicações e apresentações em congressos registradas no Currículo Lattes, com referências em ABNT, APA, Vancouver e BibTeX."
      />
      @for (group of groups; track group.title) {
        <section class="mt-11">
          <h2 class="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{{ group.title }}</h2>
          <div class="mt-4 border-t border-line">
            @for (project of group.projects; track project.id) {
              <app-research-card [project]="project" />
            }
          </div>
        </section>
      }
    </section>
  `,
})
export class ResearchSection {
  readonly groups = researchGroups;
}
