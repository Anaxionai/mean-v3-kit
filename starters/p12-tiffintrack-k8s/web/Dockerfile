# The TiffinTrack web image (task 10): nginx serves the built Angular app at /.
# The app imports ../../../../ws/src/client (from src/app/<component>/), which lies outside
# web/, so build from tiffintrack/ (the build context is ".", not "web"):
#   docker build -f web/Dockerfile -t tiffintrack-web:0.1.0 .
# web/Dockerfile.dockerignore then decides what Docker may copy (only web/ and the client).

# Build stage: install the locked packages and build the app. ng build writes it to
# web/dist/web/browser/ (dist/<project name>/browser/; the project is called web).
FROM node:26-alpine AS build
WORKDIR /app/web
COPY web/package.json web/package-lock.json ./
RUN npm ci
COPY web ./
# The same relative path as on your laptop: /app/web/src -> /app/ws/src/client.ts
COPY ws/src/client.ts /app/ws/src/client.ts
RUN npm run build

# Final stage: nginx (the tag in the kit's VERSIONS.md) with the built files only.
# The build output is dist/web/browser/, where index.html is. Copy dist/ instead and nginx
# keeps its own "Welcome to nginx!" page at /.
FROM nginx:1.30.8-alpine
COPY --from=build /app/web/dist/web/browser /usr/share/nginx/html
EXPOSE 80
