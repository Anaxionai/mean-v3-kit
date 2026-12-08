import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// TODO(task 9): add withComponentInputBinding() to provideRouter, so pages
//   get the path and query parameters as inputs.
// TODO(task 10): add provideHttpClient(), for the Api service.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
