# Match Centre Guided starter (P2, module 4, week 7)

This folder is a ready-made `matchcentre/` project for the Guided level of P2.
It does the set-up for you: the Angular CLI app, the test runner, the file
layout, and the typed inputs and signatures the briefs ask for. It gives you
no answers. Each stub throws `new Error('TODO(task NN): ...')` or holds a
`TODO(task NN)` comment, and you write it in task NN of module 4
(P2 Match Centre).

## What is included

- The app that `## Create it yourself` in `README.md` makes (Angular 22,
  TypeScript 6, Vitest through `ng test`), with the scripts `dev` and `test`
  already added, and without the CLI's `README.md`, `src/app/app.spec.ts`,
  `src/app/app.css` and start page. `package-lock.json` pins every version.
- `mockup.html`: its head is ready (viewport tag and the link to
  `mockup.css`). The body is yours. `mockup.css` is empty.
- `src/styles.css`: empty; task 11 fills it from `mockup.css`.
- `src/types.ts`: `Ball`, `Innings`, `MatchState` and `MatchMeta` are empty,
  because typing the real feed is task 10. `BattingRow` and `BowlingRow`
  (task 11) and `RunRatePoint` (task 13) are given.
- `src/score.ts`: the seven functions, as stubs with typed parameters.
- `src/score.test.ts`: four `it.todo` tests for you to write (tasks 10 and 13).
- `src/config.ts`: `FEED_URL`, the feed's address.
- `src/app/`: `App` shows a placeholder page, so that `npm run dev` works at
  once. `BattingTable`, `BowlingTable`, `Scorecard`, `Commentary`, `LiveMatch`
  and `RunRateChart` sit each in its own folder, as `ng generate component`
  makes them, with their inputs typed and their templates empty. They have no
  `.css` file: your styles stay in `src/styles.css`.
- `src/checks/`: the starter checks (see below).

Not included, because they are yours: `src/sample.ts` and
`src/live-sample.json` (task 10), `evidence.md` and `AI_LOG.md`, and `docs/`
and your own `README.md` (task 16).

## Copy it in (task 9, step 2)

You need Node (the version in the kit's `VERSIONS.md`) and the Angular CLI
from card 5. Run `git pull` in `~/mean-v3-kit`. Then, in Git Bash, in task 9's
folder:

```bash
cp -r ~/mean-v3-kit/starters/p02-matchcentre matchcentre
cd matchcentre
npm install
npm run dev
```

At http://localhost:4200 you see the starter's placeholder page, not
Angular's start page. Then go on with step 4: `mockup.html` exists and its
head is ready (steps 4 and 5), so you start with its body in step 6. Open it
from disk with Ctrl+O, as step 12 says.

Copy the starter only once, in task 9. From task 10 on, you copy your own
`matchcentre/` folder forward, as each brief says:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - matchcentre | tar -xf -
```

## Run it

```bash
npm run dev                            # the app at http://localhost:4200
npm run build                          # the production build, into dist/matchcentre/browser
npm test                               # skipped checks and 4 todo, until you switch them on
npx tsc -p tsconfig.app.json --noEmit  # task 10's type check: no output
```

## Steps you skip

- **Task 9:** step 1 (Core only); the `dev` and `test` scripts exist.
- **Task 11:** step 1's `app.spec.ts` is already deleted; step 3's
  `BattingRow` and `BowlingRow` exist; step 4: the four components exist, so
  do not run `ng generate component` (it would stop, because the files exist).
- **Task 12:** step 1 (`src/config.ts`) is done; step 2: `LiveMatch` exists
  and declares `match`. You still inject `HttpClient` there.
- **Task 13:** step 1's `RunRatePoint` exists (`runRatePoints` is yours);
  step 4: `RunRateChart` exists and declares `points`.

## The starter checks

- `src/checks/score-checks.spec.ts`: `battingCard`, `bowlingCard` and
  `describeBall` (task 11); `runRatePoints` (task 13).
- `src/checks/tables-checks.spec.ts`: `BattingTable` and `BowlingTable` (task 11).
- `src/checks/live-match-checks.spec.ts`: polling and clean-up (task 12), and
  the loading and error states (task 14).
- `src/checks/run-rate-chart-checks.spec.ts`: the SVG line and its labels
  (task 13).

When you finish a task, delete `.skip` from its group and run `npm test`.
The checks use a made-up match in the feed's format and a pretend server, so
the replay server need not run. They test only what every fair solution
agrees on. They are not part of your tasks: the tests in `src/score.test.ts`
are yours. `ng build` leaves out every `.spec.ts` file.

## Your TODOs

| Task | Files | What you write |
|---|---|---|
| 9 | `mockup.html`, `mockup.css` | the static page with two sections, and its phone-first layout |
| 10 | `src/types.ts`, `src/score.ts`, `src/score.test.ts` | the four feed types, `src/sample.ts` and the saved sample; `inningsRuns`, `inningsWickets`, `oversText` and their tests |
| 11 | `src/styles.css`, `src/score.ts`, the four component folders, `src/app/app.ts`, `app.html` | the styles from `mockup.css`; `battingCard`, `bowlingCard`, `describeBall`; the `chosen` signal, `computed` rows and templates; `match = sample` |
| 12 | `live-match/`, `src/app/app.ts`, `app.html`, `src/styles.css` | polling with `interval`, `exhaustMap` and `takeUntilDestroyed`; the score line and the title `effect`; `/meta`; Pause and Resume; the `.board` grid |
| 13 | `src/score.ts`, `src/score.test.ts`, `run-rate-chart/`, `live-match/`, `src/styles.css` | `runRatePoints` and its test; the `line` computed and the SVG; the `points` computed and the Run rate section |
| 14 | `live-match/`, `src/styles.css` | `catchError` inside the poll; the loading, error and empty states; the accessibility fixes |
| 15 | `src/index.html`, `src/app/app.html` | the title and description; the Cricsheet credit. The `build:pages` script goes in `package.json`, which cannot hold a comment. |

Tasks 1 to 7 are learn cards and task 8 is the concept check: none of them
uses the starter. Task 16, the wrap-up, has no TODO: you write `README.md`
(in place of this folder's) and `EXPLAIN.md`, not code.

To see what is left, search the folder for `TODO` with Ctrl+Shift+F in
VS Code. Delete each TODO comment when you have done it.

## What you still write yourself

Everything a task asks for:

- the mock-up's HTML and CSS, and every style of the app;
- the four feed types, `src/sample.ts`, your saved sample and your tests;
- every function body in `score.ts`;
- every template, signal, `computed` and `effect`, the polling and the chart;
- the loading, error and empty states and the accessibility fixes;
- the GitHub Pages set-up, `evidence.md`, `AI_LOG.md` and the wrap-up files.
