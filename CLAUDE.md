# Imalo Education Website

The public website of Imalo, a German-language afterschool program in Sibiu, in Romanian and German. One zoneless Angular 22 app, prerendered to static files for
Firebase Hosting, with no backend. (`imalo-education-webapp` is a separate internal app.)

Before non-trivial work, read `ai_docs/index.md`, then open only the docs that match the task.

## Commands (repo root)

| Task | Command |
|---|---|
| Full check, starts nothing | `./build-test.sh` (`--skip-tests` for a faster one) |
| The same checks and tests without the build | `./test.sh` |
| Build only | `./build.sh` |
| Unit tests | `npm test -- --watch=false` |
| One spec | `npm test -- --watch=false --include='src/app/services/language.service.spec.ts'` |
| Lint, format check, build | `npm run lint`, `npm run format:check`, `npm run build` |
| Run the app | `./run.sh` (opens a browser) |
| Finished site in `output/site/`, deploys nothing | `./publish.sh` (builds first; no checks or tests) |
| Deploy (the user's to run) | `firebase deploy --only hosting`, after a build |

## Environment

- Dev server `http://localhost:4202`. Check the port before starting it.
- The EmailJS settings are real: sending the contact form sends an email to Imalo. Don't submit it while testing.
- No e2e tests, no CI.

## Hard rules

- Every text exists in Romanian and German. Change both, in the same change; only the privacy policy is Romanian only.
- The language comes from the URL (`/de` is German). Build links with `LanguageService.localize()`, never store a language choice.
- `src/environments/environment.ts` is public client config. Never put a secret in it.
- Nothing that tracks a visitor may load before `ConsentService` has a yes. A new tracker or cookie also changes the privacy policy text.
- Data from `galleryImages.json` goes through `src/app/shared/parsers.ts`, never through a cast.
- State a template reads must be a signal: the app is zoneless. Forms are Signal Forms.
- Every page is prerendered: browser-only APIs need `afterNextRender` or a platform check.
- Don't delete `src/google829ea8c08fad9b84.html` (Google site verification).
- The photos, logo and texts belong to Imalo. Prices, schedule and contact data come from the user, never from a guess.

When code and docs disagree, trust the code and fix the doc in the same change.
