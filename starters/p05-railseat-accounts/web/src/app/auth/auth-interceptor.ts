import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Every request of the app passes through here (task 9, step 7 adds it to
 * provideHttpClient with withInterceptors).
 *
 * TODO(task 9):
 * - inject Auth and Router at the top, never inside catchError;
 * - send req.clone({ withCredentials: true, setHeaders }), with
 *   `Authorization: Bearer <token>` when auth.token is set;
 * - catchError: on a 401 from any URL but /auth/login and /auth/refresh,
 *   return auth.refresh() and send the request once more with switchMap;
 * - if that refresh fails: auth.expire(), go to /login, rethrow.
 * TODO(task 13): never refresh or sign out on a 403: rethrow it, so the
 *   calling page shows its message.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  throw new Error(`TODO(task 9): add the token to ${req.method} ${req.url}`);
};
