import { computed, Component, signal } from '@angular/core';
import { LinkIcon } from '../../components/link-icon/link-icon';
import { SectionHeading } from '../../components/section-heading/section-heading';
import { PackageGroup, packageLicenses } from '../../data/package-licenses';

const groupLabels: { key: PackageGroup; title: string; description: string }[] = [
  { key: 'runtime', title: 'Dependências de execução', description: 'Pacotes declarados para o funcionamento do site.' },
  { key: 'development', title: 'Ferramentas de desenvolvimento', description: 'Pacotes declarados para compilar, formatar e testar o projeto.' },
  { key: 'transitive', title: 'Dependências indiretas', description: 'Pacotes incluídos pelas dependências diretas, inclusive opcionais de outras plataformas.' },
];

@Component({
  selector: 'app-licenses-page',
  imports: [SectionHeading, LinkIcon],
  template: `
    <section class="shell section-space">
      <app-section-heading
        eyebrow="Código aberto"
        title="Licenças dos pacotes"
        description="Inventário das versões registradas no package-lock.json. Cada licença aponta para seu texto quando possui um identificador SPDX único."
        [headingLevel]="1"
      />

      <div class="license-summary mt-12">
        <p><strong>{{ total }}</strong> pacotes e versões no inventário</p>
        <p>Atualizado a partir do arquivo de dependências do projeto.</p>
      </div>

      <div class="license-search mt-10">
        <label for="license-query" class="tool-label">Buscar pacote ou licença</label>
        <input
          id="license-query"
          class="tool-input"
          type="search"
          autocomplete="off"
          placeholder="Ex.: Angular, MIT, Apache-2.0"
          [value]="query()"
          (input)="onSearch($event)"
        />
        <p class="tool-footnote mt-2" aria-live="polite">{{ resultCount() }} resultado(s)</p>
      </div>

      @for (section of sections(); track section.key) {
        @if (section.items.length) {
          <section class="license-section mt-14" [attr.aria-labelledby]="section.key + '-title'">
            <div class="license-section-heading">
              <div>
                <h2 [id]="section.key + '-title'" class="text-2xl font-semibold tracking-tight text-ink">{{ section.title }}</h2>
                <p class="mt-2 text-sm text-muted">{{ section.description }}</p>
              </div>
              <span class="license-count">{{ section.items.length }}</span>
            </div>
            <ul class="license-list">
              @for (item of section.items; track item.name + '@' + item.version) {
                <li class="license-row">
                  <a class="license-package" [href]="packageUrl(item.name, item.version)" target="_blank" rel="noopener noreferrer">
                    <app-link-icon name="package" /> {{ item.name }}
                  </a>
                  <span class="license-version">{{ item.version }}</span>
                  @if (licenseUrl(item.license); as url) {
                    <a class="license-id" [href]="url" target="_blank" rel="noopener noreferrer"><app-link-icon name="license" /> {{ item.license }}</a>
                  } @else {
                    <span class="license-id">{{ item.license }}</span>
                  }
                </li>
              }
            </ul>
          </section>
        }
      }

      @if (!resultCount()) {
        <p class="mt-12 text-muted">Nenhum pacote encontrado para “{{ query() }}”.</p>
      }

      <section class="license-section mt-16" aria-labelledby="bundled-assets-title">
        <h2 id="bundled-assets-title" class="text-2xl font-semibold tracking-tight text-ink">Arquivos incorporados ao site</h2>
        <p class="mt-2 text-sm text-muted">Além dos pacotes npm, estes arquivos são distribuídos diretamente com o site.</p>
        <ul class="license-list mt-6">
          <li class="license-asset-row">
            <span>Folha de estilos e fontes do KaTeX</span>
            <a class="license-id" href="/katex/LICENSE"><app-link-icon name="license" /> Licença MIT</a>
          </li>
          <li class="license-asset-row">
            <span>Estilo de citação ABNT (CSL)</span>
            <a class="license-id" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer"><app-link-icon name="license" /> CC BY-SA 3.0</a>
          </li>
          <li class="license-asset-row">
            <span>Localização CSL em português do Brasil</span>
            <a class="license-id" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer"><app-link-icon name="license" /> CC BY-SA 3.0</a>
          </li>
        </ul>
        <p class="tool-footnote mt-4">Os créditos de autoria dos arquivos CSL estão preservados em <a href="/csl/abnt.csl"><app-link-icon name="document" /> abnt.csl</a> e <a href="/csl/locales-pt-BR.xml"><app-link-icon name="document" /> locales-pt-BR.xml</a>.</p>
      </section>
    </section>
  `,
})
export class LicensesPage {
  readonly total = packageLicenses.length;
  readonly query = signal('');
  readonly filtered = computed(() => {
    const term = this.query().trim().toLocaleLowerCase();
    return term
      ? packageLicenses.filter((item) => `${item.name} ${item.version} ${item.license}`.toLocaleLowerCase().includes(term))
      : packageLicenses;
  });
  readonly resultCount = computed(() => this.filtered().length);
  readonly sections = computed(() => groupLabels.map((group) => ({
    ...group,
    items: this.filtered().filter((item) => item.group === group.key),
  })));

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  packageUrl(name: string, version: string): string {
    return `https://www.npmjs.com/package/${name}/v/${version}`;
  }

  licenseUrl(license: string): string | null {
    return /^[A-Za-z0-9.-]+$/.test(license) ? `https://spdx.org/licenses/${license}.html` : null;
  }
}
