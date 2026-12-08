import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // HttpClient for the Api service.
    // TODO(task 10): Angular 22's default backend is fetch, which cannot report upload
    //   progress (error NG02824). Pass withXhr() from '@angular/common/http' here.
    provideHttpClient(),
  ]
};
