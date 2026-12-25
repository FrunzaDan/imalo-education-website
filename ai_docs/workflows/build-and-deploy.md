# Build and deploy

Read when: a build or start fails, changing `firebase.json` or scripts, planning a deploy, or several agents work at once.
Last verified: 2026-12-25, 54a0373

## Build

- `./build.sh`: `npm ci`, format check, lint, build, tests. `./run.sh`: installs packages if `node_modules` is missing, then starts the dev server.
- `npm run build` writes `dist/imalo-education/browser` (not named after the repo) and copies `404/index.html` to `404.html`, which Firebase serves for unknown URLs.
- Node `^22.22.3`, `^24.15.0` or `>=26`.

## Deploy

`firebase deploy` (project `imalo-education` in `.firebaserc`) is the user's to run. It ships whatever is in `dist/`, so build first. Whether the project still exists is UNKNOWN.

`firebase.json`: security headers, one-year caching for hashed bundles and `media/`, one week for `assets/`: give a changed picture a new name.

## Several agents at once

- Split by page folder in `src/app/components/`. One agent writes both languages of a page.
- Lead only: `app.*`, `src/app/services/language.service.ts`, `seo.service.ts`, `navbar/`, `src/index.html`, `src/sitemap.xml`, `src/styles.css`, both Bootstrap subsets, `firebase.json`,
  `angular.json`, `package*.json`, `CLAUDE.md`, `ai_docs/index.md`.
- A worktree needs its own `npm ci`. Two dev servers need different ports: `npm start -- --port <free port>`.
- Report in at most 15 lines: files changed, checks run with results, lead-only changes needed, open questions.
