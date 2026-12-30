# Build and deploy

Read when: a build or start fails, changing `firebase.json` or scripts, planning a deploy, or several agents work at once.
Last verified: 2026-12-30, c6b4d6b

## Build

- `./build.sh`: `npm ci`, then the production build. `./build-test.sh` is the full check: `build.sh`, then `test.sh` (format check, lint, tests), which also runs alone.
- `./run.sh`: stops if the port is taken, installs packages if `node_modules` is missing or older than `package-lock.json`, then starts the dev server.
- The five root scripts and `scripts/common.sh` (steps, failure messages, tool checks) are byte-identical in bakery-, crbrvs-, dan-frunza-, imalo-education-website and wedding-invite: change all five together. What differs
  comes from `angular.json` (port) and `firebase.json` (build folder).
- `./publish.sh`: `build.sh`, then a copy of the finished site in `output/site/` (git-ignored, replaced on every run). No checks or tests, deploys nothing.
- `npm run build` writes `dist/imalo-education/browser` (not named after the repo) and copies `404/index.html` to `404.html`, which Firebase serves for unknown URLs.
- Node `^22.22.3`, `^24.15.0` or `>=26`.

## Deploy

`firebase deploy --only hosting` (project `imalo-education` in `.firebaserc`) is the user's to run, after `./build-test.sh`: it asks nothing and ships whatever is in `dist/`
(`hosting.public`), not `output/site/`. Whether the project still exists is UNKNOWN.

`firebase.json`: security headers, one-year caching for hashed bundles and `media/`, one week for `assets/`: give a changed picture a new name.

## Several agents at once

- Split by page folder in `src/app/components/`. One agent writes both languages of a page.
- Lead only: `app.*`, `src/app/services/language.service.ts`, `seo.service.ts`, `navbar/`, `src/index.html`, `src/sitemap.xml`, `src/styles.css`, both Bootstrap subsets, `firebase.json`,
  `angular.json`, `package*.json`, `CLAUDE.md`, `ai_docs/index.md`.
- A worktree needs its own `npm ci`. Two dev servers need different ports: `npm start -- --port <free port>`.
- Report in at most 15 lines: files changed, checks run with results, lead-only changes needed, open questions.
