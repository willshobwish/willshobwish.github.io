import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage, pathMatch: 'full' },
  { path: 'trabalhos', loadComponent: () => import('./components/research-section/research-section').then((module) => module.ResearchSection) },
  { path: 'projetos', loadComponent: () => import('./components/repositories-section/repositories-section').then((module) => module.RepositoriesSection) },
  { path: 'minicursos', loadComponent: () => import('./components/resources-section/resources-section').then((module) => module.ResourcesSection) },
  { path: 'licencas', loadComponent: () => import('./pages/licenses-page/licenses-page').then((module) => module.LicensesPage) },
  { path: 'pesquisa', redirectTo: 'trabalhos', pathMatch: 'full' },
  { path: 'materiais', redirectTo: 'minicursos', pathMatch: 'full' },
  { path: 'ferramentas', redirectTo: 'trabalhos', pathMatch: 'full' },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found-page/not-found-page').then((module) => module.NotFoundPage),
  },
];
