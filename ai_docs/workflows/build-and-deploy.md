# Build and deploy

Read when: a build or start fails, changing `firebase.json` or scripts, planning a deploy, or several agents work at once.
Last verified: 2026-12-28, f5897cc

## Build

- `./build.sh`: `npm ci`, then the production build. `./build-test.sh` is the full check: `build.sh`, format check, lint, tests.
- `./run.sh`: stops if the port is taken, installs packages if `node_modules` is missing or older than `package-lock.json`, then starts the dev server.
- The four root scripts are byte-identical in bakery-, crbrvs-, dan-frunza-, imalo-education-website and wedding-invite: change all five together. What differs
  comes from `angular.json` (port), `.firebaserc` (project) and `firebase.json` (output folder).
- `npm run build` writes `dist/imalo-education/browser` (not named after the repo) and copies `404/index.html` to `404.html`, which Firebase serves for unknown URLs.
- Node `^22.22.3`, `^24.15.0` or `>=26`.

## Deploy

`./publish.sh` (project `imalo-education` in `.firebaserc`) is the user's to run: it checks the login and the project, asks for the project id, runs `build.sh`, then deploys the
fresh build (Hosting only). It runs no checks or tests: `./build-test.sh` first. `--dry-run` deploys nothing and never contacts Firebase. A plain `firebase deploy` skips all that and ships whatever is in `dist/`.
Whether the project still exists is UNKNOWN; the script says so if it doesn't.

`firebase.json`: security headers, one-year caching for hashed bundles and `media/`, one week for `assets/`: give a changed picture a new name.

## Several agents at once

- Split by page folder in `src/app/components/`. One agent writes both languages of a page.
- Lead only: `app.*`, `src/app/services/language.service.ts`, `seo.service.ts`, `navbar/`, `src/index.html`, `src/sitemap.xml`, `src/styles.css`, both Bootstrap subsets, `firebase.json`,
  `angular.json`, `package*.json`, `CLAUDE.md`, `ai_docs/index.md`.
- A worktree needs its own `npm ci`. Two dev servers need different ports: `npm start -- --port <free port>`.
- Report in at most 15 lines: files changed, checks run with results, lead-only changes needed, open questions.
