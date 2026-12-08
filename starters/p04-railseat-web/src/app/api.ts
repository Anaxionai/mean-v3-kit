import { Service } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * An answer from the API that is not 2xx, or no answer at all (status 0).
 * `message` is the API's `error` text when it sends one.
 */
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/**
 * The one way the app talks to the RailSeat API. Every method adds the
 * address from `environment.apiUrl` (../environments/environment) to `path`,
 * and turns a failed answer into an ApiError, so pages only ever see
 * ApiError.
 */
@Service()
export class Api {
  // TODO(task 10): inject HttpClient here, and add provideHttpClient() to
  //   app.config.ts.

  /** GET apiUrl + path, with `params` as the query string. */
  get<T>(path: string, params?: Record<string, string>): Observable<T> {
    // TODO(task 10): this.http.get<T>(...) piped through catchError, which
    //   rethrows with throwError(() => new ApiError(e.status, e.error?.error ?? e.message)).
    throw new Error(`TODO(task 10): GET ${path}`);
  }

  /** POST `body` as JSON to apiUrl + path. */
  post<T>(path: string, body: unknown): Observable<T> {
    throw new Error(`TODO(task 10): POST ${path}`);
  }

  /** DELETE apiUrl + path. */
  delete<T>(path: string): Observable<T> {
    throw new Error(`TODO(task 10): DELETE ${path}`);
  }
}
