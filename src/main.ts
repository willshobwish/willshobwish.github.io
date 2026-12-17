import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const { location, history } = window;

if (location.pathname === '/' && location.hash.startsWith('#/')) {
  const url = new URL(location.origin + location.hash.slice(1));
  url.search ||= location.search;
  history.replaceState(history.state, '', url);
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
