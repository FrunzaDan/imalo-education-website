# Content and SEO

Read when: changing texts, photos, contact data, the privacy policy, meta tags, sitemap or structured data.
Last verified: 2026-12-25, 54a0373

## What to change together

| Change | Files |
|---|---|
| Any text | both language blocks in the component's template |
| A page title | `ROMANIAN_TITLES` and `GERMAN_TITLES` in `app.routes.ts` |
| A page description | both texts in the component's `updateMetaTags()` call |
| A photo | `public/assets/galleryImages.json` (`imagePath`, `description.ro`, `description.de`) and the file in `public/assets/images/gallery/` |
| Address, phone, opening hours, social links | the templates, and the JSON-LD in `src/index.html` |
| A new page | `app.routes.ts`, `navbar`, and in `src/sitemap.xml` one entry per language, each with its `hreflang` links |
| What the site stores or tracks | `privacy.component.html` |

- `parseGalleryImage` keeps a photo only if it has an `imagePath`. A description missing one language is dropped, and the page then shows "photo 3 of 12" instead.

## Head tags

- `SeoService.updateMetaTags()` takes the Romanian path and derives the German one. It writes the canonical link, the locale and the `hreflang` links; pass
  `hasGermanVersion: false` for a page without a German version. Call it after the title is set.
- Pages in both languages call it inside an `effect()`, so the tags follow the language.
- `SITE_URL` in `seo.service.ts` is `https://imalo-education.web.app`. `src/index.html`, `src/sitemap.xml` and `src/robots.txt` repeat it by hand.
- `src/sitemap.xml`, `src/robots.txt` and the Google verification file are copied by the `assets` list in `angular.json`.
