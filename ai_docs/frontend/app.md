# Frontend app

Read when: changing a page, route, the language switch, gallery, contact form, cookie banner or styles.
Last verified: 2026-12-25, 54a0373

## Routes and languages

- `translatedPages()` in `app.routes.ts` defines each page once and is used twice: at the root in Romanian and under `/de` in German, with a title list for each language.
  A new page goes there, with a title in both lists. All pages are prerendered.
- `/privacy` exists only in Romanian. `GERMAN_FALLBACKS` in `language.service.ts` says where the switch goes from such a page.
- Unknown URLs redirect to `/404` or `/de/404`.
- `LanguageService.language` is `true` for Romanian (components call it `languageRO`). `localize('/offers')` gives the path in the current language. The service also sets `<html lang>`.
- Texts are written twice in the templates, in `@if (languageRO())` blocks, not with `@angular/localize`.
- After every navigation but the first, `App` moves focus to the page's `<h1>`. The skip link moves focus in code, because `#main-content` would resolve against `<base href="/">`.

## Gallery

- `GalleryCatalogService` loads `galleryImages.json` once with `httpResource`. `value()` throws while a resource is in error: guard it with `hasValue()`.
- The full view traps Tab, closes on Escape, moves with the arrow keys or a swipe, and stops at both ends. When the previous or next button disappears there, focus first moves to the
  close button, or it would fall to the page behind.

## Contact form

- `contact-form.ts` holds the schema and all texts in both languages. Name, email, phone and message are all required.
- The keys of `templateParams` in `send-email.service.ts` are the variable names in the EmailJS template. Renaming one breaks the email without an error.

## Consent

- `ConsentService` keeps the answer in local storage under `analytics-consent` and starts Firebase Analytics only after a yes, in its own chunk. A no also deletes the `_ga` cookies.
- The banner is never prerendered: `isReady` stays false until the browser has read the answer. The footer reopens it. Tests replace `ANALYTICS_LOADER`.
- crbrvs-website has a copy of this service that differs only in comments. Fix a bug in both.

## Styles

- Colour tokens are in `src/styles.css`. Bootstrap and its icons are hand-cut subsets in `src/`: a class or icon that isn't in them does nothing.
- A component's CSS over 8 kB fails the build (warning at 4 kB).
