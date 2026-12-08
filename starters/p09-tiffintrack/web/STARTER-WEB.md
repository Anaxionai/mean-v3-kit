# TiffinTrack web app: the Guided starter's Angular part (P9, tasks 18 and 19)

`web/` is an Angular CLI app, made with
`ng new web --style=css --ssr=false --ai-config=none --skip-git --defaults`, with Leaflet
1.9.4 and its types added. It came in with the rest of the starter in task 8; you use it
from task 18.

## What is included

- `package.json` and `package-lock.json`: Angular 22, TypeScript 6.0, `leaflet` 1.9.4
  (pinned: Leaflet 2 is a beta with another API) and `@types/leaflet`. Scripts `dev`
  (`ng serve`), `build` (`ng build`), `test` (`ng test --no-watch`) and the CLI's own `start`
  and `watch`. There is no `e2e` script: TiffinTrack has no Playwright test in Core. The CLI's
  file names; no demo page, no CLI `README.md`, no `app.spec.ts`.
- `angular.json` with `"allowedCommonJsDependencies": ["leaflet"]`: Leaflet 1.9.4 is not an
  ES module, and without this line `ng build` prints a warning about it.
- `src/environments/environment.development.ts` (`wsUrl: 'ws://localhost:3001'`, for
  `ng serve`) and `environment.ts` (`wsUrl: ''`, for `ng build`), and `src/config.ts`:
  `WS_URL`, the app's only server address (`environment.wsUrl`, or `ws://localhost:3001`).
  P12 task 10 changes that fallback.
- Stubs with comments: the components `rider-map` and `order-tracker`
  (`rider-map/rider-map.ts`, `.html`, `.css`, and the same for `order-tracker`),
  `src/timeline.ts` and `src/timeline.test.ts`; `src/app/app.ts` shows the map.

## Task 18

Steps 1 and 2 are done: skip `ng new`, the scripts, the two installs,
`ng generate environments` and `src/config.ts`. In step 3, skip
`ng generate component rider-map`. In `tiffintrack/web/`:

```bash
npm install
npm test        # 3 todo
npm run build   # passes: the stubs type-check
npm run dev     # http://localhost:4200 (the map stays empty until you write it)
```

Add Leaflet's stylesheet to `src/styles.css` (step 3) and write `RiderMap` (steps 3 to 9).
`app.html` shows it already.

## Task 19

Step 4's `ng generate component order-tracker` is done. Write `LABELS` and `applyStatus` in
`src/timeline.ts`, the three tests in `src/timeline.test.ts` (change each `test.todo` to a
test), `OrderTracker`, and the `?order=` switch in `App`.

## Your TODOs

| Task | File | What you write |
| ---- | ---- | -------------- |
| 18 | `src/styles.css`, `src/app/rider-map/*` | Leaflet's stylesheet; the map, the tile layer and your comment on the tile policy, one marker per rider, the status line |
| 19 | `src/timeline.ts`, `src/timeline.test.ts` | `LABELS`, `applyStatus`, three tests |
| 19 | `src/app/order-tracker/*`, `src/app/app.ts`, `app.html` | the live order page, the `?order=` switch |

The components import `../../../../ws/src/client`, your own socket client from task 10, from
outside `web/`. Leave out the `.ts` at the end: with it, `ng build` stops with TS5097. The
Angular build allows a file outside the app, and `npm run build` checks it.
From task 19 on, run `npm install` in `tiffintrack/web/` too after each copy-forward.
