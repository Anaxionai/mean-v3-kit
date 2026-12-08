# ReelPipe web app: the Guided starter's Angular part (P8, tasks 10, 11 and 13)

`web/` is an Angular CLI app, made with
`ng new web --style=css --ssr=false --ai-config=none --skip-git --defaults`. It came in with
the rest of the starter in task 9; you use it from task 10.

## What is included

- `package.json` and `package-lock.json`: Angular 22 and TypeScript 6.0. Scripts `dev`
  (`ng serve`), `build` (`ng build`), `test` (`ng test --no-watch`) and the CLI's own `start`
  and `watch`. The CLI's file names; no demo page, no CLI `README.md`, no `app.spec.ts`.
- `src/environments/environment.ts` and `environment.development.ts` with
  `apiUrl: 'http://localhost:3000'`, as `ng generate environments` makes them.
- `src/app/app.config.ts` with `provideHttpClient()` (you add `withXhr()` in task 10).
- Stubs with comments: `src/app/api.ts` (the `Api` service: `createUpload`,
  `putWithProgress`, the types `UploadTarget` and `CreatedUpload`), `src/app/videos.ts` (the
  `Videos` service: `load`, `stop`), and the components `upload-form` and `video-list`
  (`upload-form/upload-form.ts`, `.html`, `.css`, and the same for `video-list`).
  `src/app/app.ts` shows the form.

## Task 10

Step 1 is done: skip `ng new` and the scripts. In step 3, skip `ng generate environments` and
`ng generate service api`; in step 7, skip `ng generate component upload-form`. In
`reelpipe/web/`:

```bash
npm install
npm run build   # passes: the stubs type-check
npm run dev     # http://localhost:4200
```

Add `withXhr()` in `app.config.ts` (step 4), then write `createUpload`, `putWithProgress` and
`UploadForm` (steps 3 to 9).

## Task 13

Steps 2 and 4's `ng generate` lines are done. Write the types and `listVideos` in
`src/app/api.ts`, the `Videos` service, `VideoList`, and show it in `app.html`; call
`videos.load()` in `UploadForm`.

## Your TODOs

| Task | File | What you write |
| ---- | ---- | -------------- |
| 10 | `src/app/app.config.ts`, `src/app/api.ts`, `src/app/upload-form/*` | `withXhr()`, `createUpload`, `putWithProgress`, the form with its progress bar |
| 11 | `src/app/api.ts`, `src/app/upload-form/upload-form.ts` | `completeUpload`, called after the PUT |
| 13 | `src/app/api.ts`, `src/app/videos.ts`, `src/app/video-list/*`, `src/app/app.ts`, `app.html`, `upload-form.ts` | the types, `listVideos`, the polling service, the list, `videos.load()` after an upload |

The tasks ask for no unit test in `web/`. If you write one (`src/**/*.spec.ts` or
`*.test.ts`), `npm test` runs it; with none, it stops with `No tests found matching the
following patterns`, which is expected.
From task 11 on, run `npm install` in `reelpipe/web/` too after each copy-forward.
