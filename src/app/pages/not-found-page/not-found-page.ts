import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="shell section-space" aria-labelledby="not-found-title">
      <p class="eyebrow">Erro 404</p>
      <h1 id="not-found-title" class="section-title mt-4">Página não encontrada</h1>
      <p class="mt-4 leading-relaxed text-muted">
        O endereço pode ter mudado ou a página pode ter sido removida.
      </p>
      <a class="text-link mt-7" routerLink="/">
        <span aria-hidden="true">←</span> Voltar ao início
      </a>
    </section>
  `,
})
export class NotFoundPage {}
