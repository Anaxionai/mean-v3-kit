import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from '../api';
import { Bookings } from '../bookings';

/** The signed-in user, as /auth/login, /auth/refresh and /auth/me send it. */
export interface AuthUser {
  id: string;
  email: string;
  /** 'passenger', 'agent' or 'admin'. */
  role: string;
}

/** The answer of POST /auth/login and POST /auth/refresh. */
export interface LoginBody {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

/**
 * The session: the access token in memory (never localStorage), the user,
 * and the one shared refresh. Task 9 writes it; the interceptor and the
 * guard (task 13) read it.
 */
@Service()
export class Auth {
  private api = inject(Api);
  private bookings = inject(Bookings);
  /** The refresh that is running now, shared by every caller, or null. */
  private refreshing: Observable<LoginBody> | null = null;

  /** The access token: memory only. */
  token: string | null = null;
  /** The signed-in user, or null. */
  readonly user = signal<AuthUser | null>(null);
  /** True after expire(), so the login page says "Please sign in again." */
  readonly expired = signal(false);

  /** POST /auth/login; keep access_token and user. */
  login(email: string, password: string): Observable<AuthUser> {
    throw new Error(`TODO(task 9): sign in ${email}`);
  }

  /**
   * POST /auth/refresh (the cookie goes with it) and keep the new token and
   * user. Ten callers at the same moment share one request:
   * this.refreshing ??= ...pipe(tap(...), finalize(() => (this.refreshing = null)), shareReplay(1)).
   */
  refresh(): Observable<LoginBody> {
    throw new Error('TODO(task 9): refresh the session once for every caller');
  }

  /** For provideAppInitializer: refresh(), with any error turned into "not signed in". */
  restore(): Observable<unknown> {
    throw new Error('TODO(task 9): restore the session when the app starts');
  }

  /** GET /auth/me: the user the API sees. */
  me(): Observable<AuthUser> {
    throw new Error('TODO(task 9): get /auth/me');
  }

  /** POST /auth/logout, then clear the token, the user and bookings.cards. */
  logout(): Observable<unknown> {
    throw new Error('TODO(task 9): sign out');
  }

  /** The refresh failed: clear everything and set `expired`. */
  expire(): void {
    throw new Error('TODO(task 9): end the session');
  }
}
