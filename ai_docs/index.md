# Index

Open only the rows that match the task.

| Read when... | File | Lines |
|---|---|---|
| Pages, routes, languages, gallery, contact form, cookie banner, styles | [frontend/app](frontend/app.md) | 36 |
| Texts, photos, privacy policy, meta tags, `hreflang`, sitemap, structured data | [frontend/content-and-seo](frontend/content-and-seo.md) | 28 |
| Build or start fails, scripts, `firebase.json`, deploy, several agents at once | [workflows/build-and-deploy](workflows/build-and-deploy.md) | 24 |

## Feature map

Paths are under `src/app/`; a bare name is `services/<name>.service.ts`. Specs sit beside the code. Routes: `app.routes.ts`. `sitemap.xml`, `robots.txt` and `llms.txt` are in `src/`.

| Feature | Components | Services, helpers, data |
|---|---|---|
| Info pages | `components/home/`, `components/about-us/`, `components/offers/`, `components/schedule/` | `language`, `seo` |
| Language switch | `components/navbar/` | `services/language.service.ts` |
| Gallery | `components/gallery/` | `gallery-catalog`, `shared/parsers.ts`, `shared/focus-trap.ts`, `public/assets/galleryImages.json` |
| Contact | `components/contact/` | `send-email`, `shared/form-patterns.ts` |
| Consent, privacy | `components/cookie-banner/`, `components/privacy/`, `components/footer/` | `consent`, `firebase.ts` |

For people, not for tasks: `README.md`, `Documentation/`.
