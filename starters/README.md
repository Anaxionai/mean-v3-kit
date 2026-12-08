# Guided starters

Every project in MEAN-V3 has three levels. Your mentor tells you yours, and may change it as you go.

- **Core**: you start from an empty folder and follow the task brief.
- **Guided**: you start from the starter in this folder. It does the set-up for you: project files, folder layout, configuration, test set-up, types and function signatures. Every piece of logic the tasks ask for is still yours to write. It is marked `TODO(task NN)`, with NN the task's number in that project's module.
- **Stretch**: Core, plus the module's Stretch goals.

A starter never contains a solution. AxReview grades Guided and Core work against the same Source of Truth.

## The two shapes

- **Starter**: a whole product folder, or the part the brief names. You copy it in once, in the task the table names, with `cp -r`. The kit holds no `node_modules/`, so `cp -r` is quick here.
- **Add-on**: new files for the product folder you already have, laid out with the same paths (for example `api/src/security.ts`). An add-on never replaces one of your files. Where one of your files must change, such as a router to mount, its `STARTER.md` shows the lines to add and the task that adds them.

## The 13 starters

| Folder | Project | Module | Weeks | Shape | First task | Goes into |
|---|---|---|---|---|---|---|
| `p01-paisalens/` | P1 PaisaLens | 3 | 5 and 6 | starter | task 7 | `paisalens/` |
| `p02-matchcentre/` | P2 Match Centre (an Angular CLI app) | 4 | 7 | starter | task 9 | `matchcentre/` |
| `p03-railseat-api/` | P3 RailSeat API | 5 | 8 | starter | task 8 | `railseat/` (`api/` and `docs/`) |
| `p04-railseat-web/` | P4 RailSeat web (an Angular CLI app) | 6 | 9 | starter | task 9 | `railseat/web/` |
| `p05-railseat-accounts/` | P5 RailSeat accounts | 7 | 10 | add-on | task 7 | your `railseat/` |
| `p06-railseat-payments/` | P6 RailSeat payments | 8 | 11 | add-on | task 8 | your `railseat/` |
| `p07-shortly/` | P7 Shortly | 9 | 12 and 13 | starter | task 8 | `shortly/` |
| `p08-reelpipe/` | P8 ReelPipe | 10 | 14 and 15 | starter | task 9 | `reelpipe/` |
| `p09-tiffintrack/` | P9 TiffinTrack | 11 | 16 and 17 | starter | task 8 | `tiffintrack/` |
| `p10-railseat-scale/` | P10 RailSeat at scale | 12 | 18 | add-on | task 7 | your `railseat/` |
| `p11-shortly-pipeline/` | P11 Shortly ships | 13 | 19 | add-on | task 9 | your `shortly/` |
| `p12-tiffintrack-k8s/` | P12 TiffinTrack on Kubernetes | 14 | 20 and 21 | add-on | task 9 | your `tiffintrack/` |
| `p13-shortly-live/` | P13 Shortly live | 15 | 22 | add-on | task 7 | your `shortly/` |

The capstone (weeks 23 to 28) has no starter: you reuse your own code from these projects, as [`../capstone/README.md`](../capstone/README.md) explains.

## The web apps: Angular

Every web app in this course is an Angular app, made with the Angular CLI and the `ng new` line in [`../VERSIONS.md`](../VERSIONS.md). The two web starters and every `web/` folder below keep the CLI's own file names (`src/app/app.ts`, a component `x` in `x/x.ts`), and their `package.json` has the course's scripts: `dev` (`ng serve`, on http://localhost:4200), `build`, `test` (`ng test --no-watch`) and, where the project has Playwright tests, `e2e`.

- **`p02-matchcentre/`** is a whole Angular app with standalone components and signals. Its `README.md` has a `## Create it yourself` section: the commands a Core student runs to make the same app.
- **`p04-railseat-web/`** is RailSeat's whole `web/` app: the five routes, services with signals for the API, reactive forms and the Playwright set-up.

Starters for other products carry their web part in a `web/` folder, with its own `web/STARTER-WEB.md`. As everywhere, the logic is yours: these files hold `TODO(task NN)` marks, not answers.

| Starter | What its `web/` folder holds |
|---|---|
| `p05-railseat-accounts/` | Angular files for your RailSeat web app: the HTTP interceptor that adds the token and refreshes the session, the route guard, the sign-in pages, and the Playwright test `tests/e2e/roles.spec.ts` |
| `p07-shortly/` | Shortly's web app (an Angular CLI app): the analytics page, its `.env.example` and the Playwright set-up |
| `p08-reelpipe/` | ReelPipe's web app (an Angular CLI app): the upload page with a progress bar and the list of videos |
| `p09-tiffintrack/` | TiffinTrack's web app (an Angular CLI app): the live map with Leaflet and the order timeline; `web/src/config.ts` holds `WS_URL`, the WebSocket address |
| `p11-shortly-pipeline/` | `STARTER-WEB.md` and the Playwright test `tests/e2e/analytics.spec.ts` for Shortly's web app |
| `p12-tiffintrack-k8s/` | The web image: a `Dockerfile` that builds the Angular app and serves `dist/<app>/browser/` with `nginx`, and its `.dockerignore` files |

## How to use one

1. Pull the kit first, so you have the latest version: `cd ~/mean-v3-kit && git pull`.
2. Open the folder's `STARTER.md`. It gives the exact copy command, how to run the project, and a table of every TODO with its task number. A starter with a web app has a second file for that part, `web/STARTER-WEB.md`.
3. In Git Bash, `cd` to the task folder the brief names, then run the copy command from `STARTER.md`. For a starter, for example:

   ```bash
   cp -r ~/mean-v3-kit/starters/p01-paisalens paisalens
   cd paisalens
   npm install
   ```

   For an add-on, `STARTER.md` gives the command that adds its files to your folder without overwriting yours (`cp -rn`).
4. Install and check it as `STARTER.md` says (`npm install`, then `npm test`). Everything passes as shipped.
5. Work through the tasks. When a task's TODOs are done, remove the `skip` or `todo` marks from that task's tests so they run.

## Copy forward, never copy a starter twice

Copy a starter only once, in the task the table names. After that, you copy your own product folder forward from task to task, without `node_modules/` and `dist/`, with the `tar` one-liner from P1 (module 3, task 8). In the new task's folder:

```bash
tar -C ../<previous task folder> --exclude=node_modules --exclude=dist -cf - paisalens | tar -xf -
```

Put your own product folder's name in place of `paisalens`. In an Angular app the line also copies the CLI's `.angular/` build cache. That is fine: the cache grows to 5–6 MB in a real project, but it is git-ignored (the app's own `.gitignore` lists it), so it never reaches Git. Then run `npm install` in each package of the copy, as each brief says. Never `cp -r` a folder that holds `node_modules/`: it has tens of thousands of files, and Windows chokes on its long paths.

## Good to know

- **Skipped tests are normal.** Before you write a task's code, its tests show as "skipped" or "todo" in the output. They are not failures. Paste the output as the brief asks.
- **`STARTER.md` is not your README.** You write the product's `README.md` yourself in the project's wrap-up. (P2's starter also carries the kit's `README.md` with the Core commands; your own replaces it in the wrap-up.)
- **Line endings:** the kit's `.gitattributes` keeps every text file in LF. If you create a shell script, check that VS Code's status bar says `LF`.
- **Versions:** the starters use the versions in the kit's [`VERSIONS.md`](../VERSIONS.md). Commit `package-lock.json` with your code, never `node_modules/`.
- **Stuck on a TODO?** Read the task's Learn links, ask AxTutor to explain the idea (not to write the code), then ask your mentor.
