# RailSeat web: the Guided starter for P4 (module 6, week 9)

This folder is a `railseat/web/` folder with the set-up already done: an Angular CLI app with the course's scripts, the API address in `src/environments/`, Tailwind and Playwright installed, the pages, the API's types and the services' signatures. All the logic that a task asks for is still yours. Each piece is marked `TODO(task NN)`, where NN is the task's number in module 6 (P4 RailSeat web).

It talks to your own RailSeat API from P3 (module 5) on port 3000. There is no sign-in yet: P5 adds it.

## What is included

| Path | What it gives you |
|---|---|
| `package.json`, `package-lock.json` | The app that `ng new web --style=css --ssr=false --ai-config=none --skip-git --defaults` makes (Angular 22, TypeScript 6, Vitest through `ng test`), plus `tailwindcss`, `@tailwindcss/postcss`, `postcss` and `@playwright/test`, at pinned versions. Scripts: `dev` (`ng serve`), `build`, `test` (`ng test --no-watch`), `e2e` (`playwright test`), and the CLI's `start` and `watch` |
| `src/environments/` | `environment.ts` and `environment.development.ts`, with `apiUrl: 'http://localhost:3000'`, and their `fileReplacements` in `angular.json` |
| `src/app/app.ts`, `app.html` | Shows only the Search page. You add the header and `<router-outlet />`. |
| `src/app/app.routes.ts`, `app.config.ts` | Empty routes, and `provideRouter` without its features |
| `src/app/pages/` | `search`, `results`, `seat-map`, `my-bookings` and `not-found`, each with an `<h1>`, as `ng generate component pages/<name> --skip-tests` makes them |
| `src/app/pages/search/search-form.ts`, `search-form.spec.ts` | The `SearchForm` type and the stubs of `stationCode`, `notInPast`, `differentStations` and `searchForm`; seven skipped test cases |
| `src/app/types.ts` | `TrainResult`, `Seat` and `Booking`, with ids as strings |
| `src/app/api.ts` | `ApiError` (with `status`), and the `Api` service: `get`, `post` and `delete` as stubs |
| `src/app/seats.ts` | The `Seats` service: `journeyId`, the `list`, `loading` and `error` signals; `load`, `refresh`, `markBooked` and `restore` as stubs |
| `src/app/bookings.ts` | The `Bookings` service: `BookingCard`, the `cards` signal; `book`, `load` and `cancel` as stubs |
| `src/pnrs.ts` | The signatures of `loadPnrs` and `savePnr` (key `railseat.pnrs`) |
| `src/styles.css` | Plain, readable styles until Tailwind (task 15) |
| `playwright.config.ts` | Chromium only, one worker, a trace for each failure, `baseURL` from `WEB_URL` (default http://localhost:4200), and a `webServer` that runs `npm run dev` |
| `tests/e2e/booking.spec.ts` | `API` (from `API_URL`), the date helper to write, and the two tests, skipped |
| `.gitignore` | The CLI's (`node_modules/`, `dist/`, the `.angular/` cache), plus Playwright's output |

## Copy it in (task 9, step 2)

You need the Angular CLI from module 4 (card 5). First run `git pull` in `~/mean-v3-kit`. Then, in Git Bash, in task 9's folder, after you copy your `railseat/` folder from P3:

```bash
cd railseat
cp -r ~/mean-v3-kit/starters/p04-railseat-web web
cd web
npm install
```

Copy the starter only once. From task 10 on, you copy your own `railseat/` folder forward with `tar`, as in P1, then run `npm install` in `railseat/api/` and `railseat/web/`:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - railseat | tar -xf -
```

## Run it

In `railseat/web/`:

```bash
npm run dev     # then open http://localhost:4200
npm run build   # the type check and the production build, into dist/web/browser
npm test        # 7 skipped until task 11
```

For task 16, install the test browser once with `npx playwright install chromium`, then run `npm run e2e`. Playwright starts the web app itself, so start the lab's MongoDB and your API first.

## Steps already done for you

- **Task 9:** step 1 is replaced by step 2 (this copy); step 3 (the `dev` and `test` scripts; there is no `app.spec.ts`); step 4 (the five pages with an `<h1>`: do not run `ng generate`, it would stop on the files that exist). You write the routes, `withComponentInputBinding()` and the header.
- **Task 10:** step 1 (`src/environments/`), step 2's service file and `types.ts` (check the types against your API), and step 3's `ApiError`. `provideHttpClient()` and the `Api` methods are yours. The CORS fix goes in your own API's `src/app.ts`, not here.
- **Task 12:** step 1's service file and signals (`seats.ts`); `load` and `refresh` are yours.
- **Task 13:** step 3's service file (`bookings.ts`) and step 5's file (`src/pnrs.ts`), as stubs.
- **Task 15:** the packages of step 1 are installed; you create `.postcssrc.json` and write the `@import` yourself.
- **Task 16:** steps 1 to 3, except installing the browser: `@playwright/test`, the `e2e` script, `playwright.config.ts` and the `.gitignore` lines of step 12. There is no example test to delete.

## TODO map

| Task | File | What you write |
|---|---|---|
| 9 | `app.routes.ts`, `app.config.ts`, `app.ts`, `app.html` | The five routes, `withComponentInputBinding()`, the header with two `routerLink`s |
| 9 | `pages/results/`, `pages/seat-map/` | The `from`, `to`, `date` and `journeyId` inputs, the `<h1>`, the `Choose seats` test link |
| 10 | `api.ts`, `app.config.ts` | `get`, `post` and `delete` with `catchError` to `ApiError`; `provideHttpClient()` |
| 10 | `pages/results/results.ts` | The first API call, in an `effect` |
| 11 | `pages/search/search-form.ts`, `search-form.spec.ts` | The three validators, `searchForm()` and the seven tests |
| 11 | `pages/search/`, `pages/results/` | The form with its messages; the check of the URL's values |
| 12 | `seats.ts` | `load` and `refresh` |
| 12 | `pages/results/`, `pages/seat-map/` (with `seat-map.css`) | The train list with its states; the coach buttons, the seat grid, the selection and the refresh when the tab is visible again |
| 13 | `seats.ts`, `bookings.ts`, `src/pnrs.ts`, `pages/seat-map/` | `markBooked` and `restore`; `book` (optimistic, with the rollback); `loadPnrs` and `savePnr`; the booking form and its messages |
| 14 | `bookings.ts`, `pages/my-bookings/` | `load`, `cancel` and `update`; the booking cards |
| 15 | `src/styles.css`, `seat-map.css` | `@import "tailwindcss";`, then the classes in every template |
| 16 | `tests/e2e/booking.spec.ts` | The date helper and the two tests |

Tasks 1 to 7 are learn cards and task 8 is the concept check. Task 17 is the wrap-up (`railseat/README.md` and `EXPLAIN.md`). None of them writes code here, so none has a TODO.

## What you still write yourself

- Every route, page, template and form, and the whole seat map.
- Every method in `Api`, `Seats` and `Bookings`, and the saved PNRs.
- The validators, their unit tests and the Playwright tests.
- The CORS change in your API, `evidence.md`, `AI_LOG.md`, `railseat/README.md` and `EXPLAIN.md`.

Keep the UI contract's names exactly (`Search`, `My bookings`, `From`, `To`, `Date`, `Choose seats`, `Coach B1`, the seat labels, `Name`, `Age`, `Book`, `PNR`, `Cancel`, `Find a train`): the tests find the page by them.

Delete each TODO comment when you finish it. This file is not your README; delete it when no TODO is left, if you like.
