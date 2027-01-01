import { Component } from '@angular/core';
import { LinkIcon } from '../link-icon/link-icon';

@Component({
  selector: 'app-contact-section',
  imports: [LinkIcon],
  template: `
    <section id="contato" class="contact-section">
      <div class="shell grid gap-8 py-16 md:grid-cols-[1fr_auto] md:items-end md:py-20">
        <div>
          <p class="section-kicker">Contato</p>
          <h2 class="section-title mt-4">Entre em contato</h2>
          <p class="mt-5 max-w-xl leading-7 text-muted">Para conversar sobre pesquisa, software ou materiais de ensino.</p>
        </div>
        <a class="text-link contact-email" href="mailto:contato.willian.murayama@gmail.com">
          <app-link-icon name="mail" /> <span>contato.willian.murayama@gmail.com</span>
        </a>
      </div>
    </section>
  `,
})
export class ContactSection {}
