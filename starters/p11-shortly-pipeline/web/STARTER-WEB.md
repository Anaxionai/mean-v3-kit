# The web part of the P11 add-on (Angular)

One file: `tests/e2e/analytics.spec.ts`, the outline of the Playwright test that task 9's `e2e`
job runs (step 7). It uses only the UI contract's labels (`Top links`, `Short code`,
`Show clicks`, a caption starting `Clicks per day`), with `getByRole`, `getByLabel` and
`getByText`, so the same file works for an Angular page and a React one. Its comment says the
page's default address is 5173: in your Angular app, `playwright.config.ts` sets `WEB_URL` to
`http://localhost:4200`, so the test opens your page there.

Copy it only if your `shortly/web/tests/e2e/` has no test yet (`cp -n` never replaces a file):
```bash
mkdir -p shortly/web/tests/e2e
cp -n ~/mean-v3-kit/starters/p11-shortly-pipeline/web/tests/e2e/analytics.spec.ts shortly/web/tests/e2e/
```
The test is skipped (`test.skip`) until you write it: remove `.skip` when it is done.
Run it in `shortly/web/` with the stack up: `npm run e2e`.

## What your Angular web app needs for task 9
The `e2e` job runs `cp .env.example .env`, `npm ci`, `npm run build`,
`npx playwright install --with-deps chromium` and `npm run e2e` in `shortly/web/`. P7 task 25
gave your app the first, second and last items below; the P7 starter has all four. If your
`web/` has no `playwright.config.ts` yet, add Playwright as in P4: `npm init playwright@latest`
in `web/` (TypeScript, tests in `tests/e2e`), then `baseURL` from `WEB_URL` and a `webServer`
that runs `npm run dev`, with `reuseExistingServer: true`.
- `web/.env.example`: one comment line. The Angular app reads its API address from
  `src/environments/`, so the copy changes nothing, and the job's `cp` line still works.
- `package-lock.json` (for `npm ci`), and the scripts `build` (`ng build`), `dev` (`ng serve`,
  which Playwright's `webServer` starts on 4200) and `e2e` (`playwright test`).
- `@playwright/test` in `devDependencies`, and `playwright.config.ts` with
  `testDir: './tests/e2e'` and `WEB_URL` defaulting to `http://localhost:4200`.
- `src/environments/environment.development.ts` with `apiUrl: 'http://localhost:8080'`: the
  stack's API, which allows `http://localhost:4200` (`WEB_ORIGINS`).

`npm test` (`ng test --no-watch`) runs only the `*.spec.ts` and `*.test.ts` files under `src/`,
so it never picks up this Playwright file in `tests/e2e/`. Keep the test there, not in `src/`.
