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

  it('loads academic works and minicourses on their own routes', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/trabalhos');
    await fixture.whenStable();
    fixture.detectChanges();
    let page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('app-research-card')).toHaveLength(2);
    expect(page.textContent).toContain('Citar trabalho');

    await router.navigateByUrl('/minicursos');
    await fixture.whenStable();
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('app-resource-card')).toHaveLength(3);
    expect(page.textContent).toContain('Introdução à impressão 3D');
  });
});
