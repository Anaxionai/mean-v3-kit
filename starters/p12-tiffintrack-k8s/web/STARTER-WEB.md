# TiffinTrack on Kubernetes: the add-on's web part (P12, task 10, Angular)

These files go into your own `tiffintrack/web/` with the rest of the add-on.

- `web/Dockerfile`: two stages. `node:26-alpine` builds the Angular app with `npm ci` and
  `npm run build`; then nginx serves the build output at `/`. For an Angular app the build
  output is `dist/web/browser/` (`dist/<project name>/browser/`, and the project is called
  `web`), because that is where `index.html` is. Copy `dist/` instead and nginx keeps its own
  `Welcome to nginx!` page at `/`, with your app under `/web/browser/`. It builds from `tiffintrack/`, not from `web/`, because
  your components import your socket client from `../../../../ws/src/client`:

  ```bash
  docker build -f web/Dockerfile -t tiffintrack-web:0.1.0 .
  k3d image import tiffintrack-web:0.1.0 -c mern
  ```

  Built from `web/` alone (`docker build ... web`), it stops at the first `COPY` with
  `"/web/package.json": not found`. If the client is not copied in, `ng build` stops with
  `Cannot find module '../../../../ws/src/client'`.
- `web/Dockerfile.dockerignore`: what that build may copy (only `web/` and the client). The
  brief builds from `tiffintrack/` with `-f web/Dockerfile`, so Docker reads this file and
  ignores every other `.dockerignore`. It has the brief's seven lines; `web/.angular` is the
  Angular CLI's build cache, which the image never needs. `web/.dockerignore` (with
  `node_modules`, `dist`, `.angular` and `.env`) is used only by a build from `web/` alone.

## Your change in your own file (task 10, step 1)

In `web/src/config.ts`, make the fallback the page's own address, so the socket goes
through the Ingress:

```ts
export const WS_URL = environment.wsUrl || 'ws://' + location.host
```

`ng build` (and so the image) reads `src/environments/environment.ts`, where `wsUrl` is `''`,
so the page in the cluster uses `ws://localhost:8080`. `npm run dev` on your laptop reads
`environment.development.ts`, which keeps `ws://localhost:3001`. You need no `.env` file.
