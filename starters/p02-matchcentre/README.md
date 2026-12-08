# Match Centre: create it or copy it (P2, module 4, task 9)

Task 9 of module 4 makes the `matchcentre/` project. Run the commands below in
Git Bash, in task 9's folder. First run `git pull` in `~/mean-v3-kit`.

## Create it yourself

Core level. You need the Angular CLI that you installed in module 4's card 5
(`ng version` prints its version; the line that installs it is in the kit's
`VERSIONS.md`). These commands make `matchcentre/`, an Angular CLI app with
TypeScript and Vitest, and add the two scripts the briefs call: `dev` and
`test`.

```bash
ng new matchcentre --style=css --ssr=false --ai-config=none --skip-git --defaults
cd matchcentre
npm pkg set scripts.dev="ng serve"
npm pkg set scripts.test="ng test --no-watch"
```

`ng new` installs the packages itself (about a minute), so there is no
`npm install` here. If it asks whether to share usage data, answer N.
The last three commands run inside `matchcentre/`, so you are there already
when you reach task 9's step 3: skip its `cd matchcentre` and `npm install`.

- `npm run dev` serves the app at http://localhost:4200.
- `npm run build` builds it into `dist/matchcentre/browser/`.
- `npm test` runs every `.spec.ts` and `.test.ts` file under `src/` once. Until
  task 11 deletes it, that includes the CLI's own `src/app/app.spec.ts`.
- The type check of task 10 is `npx tsc -p tsconfig.app.json --noEmit`; the
  CLI's `tsconfig.app.json` supports it.

## Copy the Guided starter

Guided level. Copy this folder in as `matchcentre/`, then go on with task 9's
step 3 (`cd matchcentre`, `npm install`, `npm run dev`):

```bash
cp -r ~/mean-v3-kit/starters/p02-matchcentre matchcentre
```

The starter is the same project with the set-up done, plus stubs with
`TODO(task NN)` marks. Its `STARTER.md` lists what is included and every
TODO. Its `## Steps you skip` names the steps of tasks 9 to 13 that the
starter has done for you: skip them, because `ng generate component` stops
on files that exist. This `README.md` comes along with the copy: you replace it with your own
in task 16, the wrap-up.

Copy the starter only once, in task 9. From task 10 on, you copy your own
`matchcentre/` folder forward with `tar`, as in P1, without `node_modules/`
and `dist/`.
