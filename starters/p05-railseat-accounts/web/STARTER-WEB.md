# RailSeat accounts, the web part (P5, Angular)

New files for your own `railseat/web/`, the Angular app from P4: the `Auth` service, the HTTP interceptor, the role guard, six pages (forms ready, API calls TODO; `Forbidden` ready) and the outline of `roles.spec.ts`. Read `../STARTER.md` first: it adds the API part. Every piece of logic is `TODO(task NN)`, where NN is the task number in module 7.

## What is included

| Path in `railseat/web/` | What it is |
|---|---|
| `src/app/auth/auth.ts` | The `Auth` service: `token` (memory only), the `user` and `expired` signals, the `AuthUser` and `LoginBody` types; `login`, `refresh`, `restore`, `me`, `logout` and `expire` as stubs |
| `src/app/auth/auth-interceptor.ts` | `authInterceptor`, an `HttpInterceptorFn`: a stub |
| `src/app/auth/role-guard.ts` | `roleGuard(roles)`, which returns a `CanActivateFn`: a stub |
| `src/app/pages/login/` | `Login`: the form (`Email`, `Password`, `Sign in`) and a `Sign up` link; the submit is a TODO |
| `src/app/pages/signup/`, `verify/`, `reset/` | `Signup`, `Verify` and `Reset`, forms and buttons ready (`Sign up`, `Verify email`, `Set password`), the API calls TODO; `Verify` and `Reset` read `token` from the URL |
| `src/app/pages/forbidden/` | `Forbidden`: the heading `You do not have access to this page` and a link back to Search. Ready |
| `src/app/pages/admin/` | `Admin`: the `users` and `error` signals; the call and the list are TODOs |
| `tests/e2e/roles.spec.ts` | The outline of the role test (task 13), skipped |

They use the names of your P4 app: `Api` and `ApiError` in `src/app/api.ts`, `Bookings` and its `cards` signal in `src/app/bookings.ts`, and `src/environments/`. If yours differ, change the imports.

## Copy it in (task 7)

In task 7's folder, after the API part:

```bash
cp -rn ~/mean-v3-kit/starters/p05-railseat-accounts/web/{src,tests} railseat/web/
```

`-n` never overwrites a file you have. Nothing imports the new files yet, so `npm run build` and `npm test` in `railseat/web/` pass as before. Each page and service joins the app in the task that the table below names.

## Lines to add to your own files

All of them are in `railseat/web/src/app/`. Do each when its task comes.

- **Task 7.** `app.routes.ts`: `{ path: 'signup', component: Signup }` and `{ path: 'verify', component: Verify }`. `withComponentInputBinding()` from P4 fills `Verify`'s `token` from `?token=`.
- **Task 9.**
  - `app.config.ts`: `provideHttpClient(withInterceptors([authInterceptor]))` in place of `provideHttpClient()`, and `provideAppInitializer(() => inject(Auth).restore())`, so a reload restores the session before the first page opens.
  - `app.routes.ts`: `{ path: 'login', component: Login }`.
  - `app.ts` and `app.html`: inject `Auth`; in the header, `auth.user()`'s email and a button `Sign out` (`auth.logout()`, then go to `/`), or else a link `Sign in` to `/login`.
  - `pages/my-bookings/`: `Signed in as <email>`, from `auth.me()`.
- **Task 10.** `app.routes.ts`: `{ path: 'reset', component: Reset }`.
- **Task 13.**
  - `api.ts`: paste this block under `ApiError`. The pages and the interceptor tell a 403 from a 401 by it.

    ```ts
    // ---- P5 accounts (from the p05 add-on's web/STARTER-WEB.md) ----
    /** A 403: the user is signed in but not allowed. Never refresh or sign out on it. */
    export class ForbiddenError extends ApiError {}
    // TODO(task 13): where get, post and delete turn an error into an ApiError,
    //   throw a ForbiddenError instead when e.status is 403.
    ```
  - `app.routes.ts`: `forbidden` (`Forbidden`) and `admin` (`Admin`, with `canActivate: [roleGuard(['admin'])]`); `canActivate: [roleGuard(['passenger', 'agent', 'admin'])]` on `journeys/:journeyId/seats` and `bookings`.
  - `app.html`: a link `Admin` to `/admin`, only when `auth.user()?.role` is `admin`.
  - `bookings.ts`: `load()` becomes one `api.get<Booking[]>('/bookings')` that fills `cards`, with `loading` and `error` signals; `book()` calls `this.load()` on success. Delete `src/pnrs.ts` and its calls.
  - `pages/my-bookings/`: check that the `No bookings yet` link is named `Find a train` (module 6, task 14), so the header's `Search` link stays the only link whose name has "Search" in it.
  - `tests/e2e/booking.spec.ts`: sign in as Asha first with the labels `Email` and `Password` and the button `Sign in`. My bookings now lists every booking Asha ever made, so read the new PNR from the `PNR` output and work inside `page.getByRole('listitem').filter({ hasText: pnr })`. The lost-race test's own `POST /bookings` now needs a token: `POST /auth/login` as `ravi@example.com` with `process.env.SEED_PASSWORD` first, then send `Authorization: Bearer <access_token>`.
- **Task 15.** `pages/login/`: the `Sign in with Google` link (see its TODO).

## Run it

In `railseat/web/`, with your API on port 3000:

```bash
npm run dev     # http://localhost:4200
npm run build
npm test
SEED_PASSWORD='<your seed password>' npx playwright test   # from task 13, API and seed users ready
```

## Your TODOs (web)

| Task | Files | What you write |
|---|---|---|
| 7 | `pages/signup/signup.ts`, `pages/verify/verify.ts` | both API calls |
| 9 | `auth/auth.ts`, `auth/auth-interceptor.ts`, `pages/login/login.ts` | the token in memory, `login`, the shared `refresh`, `restore`, `me`, `logout`, `expire`; the bearer header, `withCredentials` and the one retry; the submit and its messages |
| 10 | `pages/reset/reset.ts`, `pages/login/login.html` | the two-state page and both calls; the `Forgot password?` link |
| 13 | `auth/role-guard.ts`, `auth/auth-interceptor.ts`, `pages/admin/admin.ts`, your `api.ts` (the block above), `tests/e2e/roles.spec.ts` | the guard; no refresh on a 403; the user list; `ForbiddenError` on a 403; the test |
| 15 | `pages/login/` | the `Sign in with Google` link |

Style the pages as you like (Tailwind classes, as in P4); keep the labels, button names and texts of the UI contract.
