# Ylenia Ferrara -- CV & Portfolio

Bilingual (EN/IT) portfolio website for Ylenia Ferrara, CSR Lead and Marketing & Communication Specialist.

- **Website** -- Astro on Cloudflare Pages
- **Content** -- bilingual JSON files
- **CV** -- one PDF for both languages, designed in Canva

## Repository structure

```
website/                  Astro portfolio site
  src/content/*.json      bilingual content (single source of truth)
  src/components/         one Astro component per section
  src/layouts/            HTML shell, SEO meta, fonts
  src/i18n/               i18n helper -- t(lang) reads JSON content
  src/styles/global.css   CSS design system (violet #9862DD)
  public/                 cv.pdf, static assets, robots.txt, _headers, _redirects

.github/workflows/
  deploy.yml              CI: build Astro -> deploy to Cloudflare Pages
```

## Prerequisites

- [pnpm](https://pnpm.io/) (package manager)

## Getting started

```bash
pnpm install              # install dependencies
pnpm dev                  # dev server at localhost:4321
```

## CV

The CV is a PDF that Ylenia designs in Canva. The same file serves both languages: `website/public/cv.pdf`. To update it, replace that file, bring `website/src/content/*.json` in line with it, and push. `/cv_it.pdf` redirects to it (`website/public/_redirects`).

## Scripts

| Command        | Description                         |
| -------------- | ----------------------------------- |
| `pnpm dev`     | Astro dev server                    |
| `pnpm build`   | Production build to `website/dist/` |
| `pnpm preview` | Preview production build locally    |

## Content management

All website content lives in `website/src/content/*.json`. Each bilingual file has `en` and `it` top-level keys.

| File                  | Content                                 |
| --------------------- | --------------------------------------- |
| `ui.json`             | Nav labels, hero text, section headings |
| `about.json`          | Bio, metrics                            |
| `experience.json`     | Work experience                         |
| `education.json`      | Degrees                                 |
| `skills.json`         | Skill groups                            |
| `contact.json`        | Contact info                            |
| `certifications.json` | Certification timeline                  |
| `projects.json`       | Academic projects                       |
| `writing.json`        | Medium articles                         |
| `theses.json`         | Thesis details                          |

Edit the JSON files directly, always both languages.

## SEO & Performance

The site includes:

- Canonical URLs + hreflang tags (EN/IT/x-default)
- Open Graph and Twitter Card meta tags
- JSON-LD Person structured data
- Sitemap (`@astrojs/sitemap` with i18n)
- `robots.txt`
- Responsive images with WebP + JPG fallback (`srcset`/`sizes`)
- Async Google Fonts loading (non-render-blocking)
- Cloudflare `_headers` for cache control

Lighthouse scores (production): Performance 99, Accessibility 100, Best Practices 100, SEO 100.

## Deployment

Push to `main` triggers the GitHub Actions workflow which:

1. Builds the Astro site
2. Deploys to Cloudflare Pages

Required GitHub secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The Pages project name is `ylenia-ferrara-cv` (hardcoded in the workflow).
