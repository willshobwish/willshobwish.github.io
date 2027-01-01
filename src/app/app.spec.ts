import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders the home page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Willian Murayama');
    expect(page.textContent).toContain('Explore o portfólio');
    expect(page.querySelectorAll('.page-link-row')).toHaveLength(3);
  });

  it('shows the not found page at an unknown URL and links back to the home page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/pagina-inexistente');
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const homeLink = page.querySelector<HTMLAnchorElement>('main a[href="/"]');
    expect(router.url).toBe('/pagina-inexistente');
    expect(page.querySelector('main h1')?.textContent).toBe('Página não encontrada');
    expect(homeLink?.textContent).toContain('Voltar ao início');

    homeLink?.click();
    await fixture.whenStable();
    expect(router.url).toBe('/');
  });

  it('loads academic works and minicourses on their own routes', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/trabalhos');
    await fixture.whenStable();
    fixture.detectChanges();
    let page = fixture.nativeElement as HTMLElement;
    const groups = [...page.querySelectorAll('app-research-section section section')];
    expect(groups.map((group) => group.querySelector('h2')?.textContent?.trim())).toEqual([
      'Trabalhos completos publicados em anais de congressos',
      'Resumos publicados em anais de congressos',
      'Apresentações de trabalho',
    ]);
    expect(groups.map((group) => group.querySelectorAll('app-research-card').length)).toEqual([1, 3, 4]);
    expect(groups[0].textContent).toContain('Anais do ENEPE 2025');
    expect(groups[1].textContent).toContain('v. 36');
    const publicationDates = [...groups[1].querySelectorAll('time')];
    expect(publicationDates.map((date) => [date.dateTime, date.textContent])).toEqual([
      ['2026-02-27', '27/02/2026'],
      ['2024-11-11', '11/11/2024'],
      ['2023-11-30', '30/11/2023'],
    ]);
    expect(groups[1].textContent?.match(/ISSN 2178-860X/g)).toHaveLength(3);
    expect([...groups[1].querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual([
      'https://static.even3.com/formulario-inscricao/resumo-cic-v3.824cd8e64b1946b3a9f4.pdf?v=639329560367391970',
      'https://static.even3.com/anais/1012452.pdf?v=639329560326454240',
      'https://static.even3.com/anais/794157.pdf?v=639329560073157778',
    ]);
    expect(groups[2].querySelectorAll('a')).toHaveLength(2);
    expect(page.textContent).toContain('Citar trabalho');

    await router.navigateByUrl('/minicursos');
    await fixture.whenStable();
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('app-resource-card')).toHaveLength(3);
    expect(page.textContent).toContain('Introdução à impressão 3D');
  });
});
