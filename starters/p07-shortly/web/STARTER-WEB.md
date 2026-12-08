# Shortly analytics page: the web part of the P7 starter (Angular)

`web/` is the Angular CLI app that task 25 makes, with the set-up done. You write the page,
the two calls and `fillDays`.

## What is included
- The app as `ng new web --style=css --ssr=false --ai-config=none --skip-git --defaults` makes
  it (the CLI's own file names), without the demo page, the CLI's `README.md` and
  `src/app/app.spec.ts`. `package.json` and `package-lock.json` with Angular 22 and
  TypeScript 6.0.
- Scripts `dev` (`ng serve`), `build` (`ng build`), `test` (`ng test --no-watch`) and `e2e`
  (`playwright test`), and the CLI's own `start` and `watch`.
- `src/environments/environment.ts` and `environment.development.ts` with
  `apiUrl: 'http://localhost:8080'` (the stack's API), as `ng generate environments` makes them
  (with the `fileReplacements` lines in `angular.json`).
- `.env.example`: one comment line. The app reads its API address from `src/environments/`,
  but P11's pipeline runs `cp .env.example .env` in `web/`, so the file must exist.
- `provideHttpClient()` in `src/app/app.config.ts`.
- `@playwright/test` installed and `playwright.config.ts` as in RailSeat web (P4), with
  `WEB_URL` defaulting to `http://localhost:4200`. P11 writes the first Playwright test in
  `tests/e2e/`. `.gitignore` also leaves out `test-results/`, `playwright-report/` and `.env`.
- Stubs: `src/app/stats.ts` (the `Stats` service with `top()` and `clicks(code)`, and the
  answer types `TopLink` and `LinkStats`), `src/days.ts` (`DayClicks`, `fillDays`),
  `src/days.test.ts` (three `it.todo`), and `src/app/app.ts`, `app.html`, `app.css` (the page).

## Use it (task 25)
Skip steps 4 and 5 of task 25: the app, its scripts and `src/environments/` exist. In step 6,
skip `ng generate service` and `provideHttpClient()`: write the two methods in `stats.ts`.
In `shortly/web/`:
```bash
npm install
npm test            # 3 todo until you write them
npm run build       # passes: the stubs type-check
npm run dev         # http://localhost:4200, with the stack running
```
`npm test` runs `ng test --no-watch`, which runs the `*.spec.ts` and `*.test.ts` files under
`src/` only, so it never picks up the Playwright tests in `tests/e2e/`.

## Your TODOs (task 25)
| File | What you write |
|---|---|
| `src/app/stats.ts` | `top()`, `clicks(code)` with `HttpClient` |
| `src/days.ts`, `src/days.test.ts` | `fillDays` and its three tests |
| `src/app/app.ts`, `app.html` | `Top links` with the table, the `Short code` form, the bars and the `Clicks per day` caption |

Keep the UI contract's words exactly: heading `Top links`; headers `Code`, `Target`, `Clicks`;
the input labelled `Short code`; the button `Show clicks`; a visible caption starting
`Clicks per day`. P11's Playwright test finds them with `getByRole`, `getByLabel` and `getByText`.
