# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

```
website/                 Astro portfolio site (Cloudflare Pages)
  src/content/*.json     bilingual content (single source of truth for the site)
  public/cv.pdf          the CV, one file for both languages
.github/workflows/
  deploy.yml             CI: build Astro -> deploy to Cloudflare Pages
```

## CV

The CV is a PDF that Ylenia designs in Canva. The same file serves both languages: `website/public/cv.pdf`. To update it, replace that file, bring `website/src/content/*.json` in line with it, and push. `/cv_it.pdf` redirects to it (`website/public/_redirects`).

The PDF is Ylenia's own work: do not edit or regenerate it.

## Build

```bash
pnpm install          # from repo root
pnpm dev              # Astro dev server (localhost:4321)
pnpm build            # production build -> website/dist/
pnpm preview          # preview production build locally
```

## Content management

All website content lives in `website/src/content/*.json`; edit the JSON directly.

Content files:
- `ui.json` -- nav labels, hero text, section headings (bilingual)
- `about.json` -- bio, metrics (bilingual)
- `experience.json` -- jobs (bilingual)
- `education.json` -- degrees (bilingual)
- `skills.json` -- skill groups (bilingual)
- `contact.json` -- contact info (bilingual)
- `certifications.json` -- certification timeline
- `projects.json` -- academic project works
- `writing.json` -- Medium articles
- `theses.json` -- thesis details

Bilingual files have `en` and `it` top-level keys. Components read via `website/src/i18n/index.ts`.

## Website architecture

- [website/src/pages/index.astro](website/src/pages/index.astro) -- single page, assembles all sections
- [website/src/layouts/Layout.astro](website/src/layouts/Layout.astro) -- HTML shell, SEO meta (canonical, hreflang, OG, Twitter Card, JSON-LD), async Google Fonts, scroll/nav JS
- [website/src/components/](website/src/components/) -- one Astro component per section
- [website/src/i18n/index.ts](website/src/i18n/index.ts) -- reads JSON content files, exports `t(lang)` helper
- [website/src/styles/global.css](website/src/styles/global.css) -- CSS custom properties design system (violet `#9862DD`, accessible `#7340BB` for small text)

## Images

Hero photo uses responsive images with `srcset`/`sizes`:
- `me-320w.webp` / `me-320w.jpg` -- 1x standard displays
- `me-640w.webp` / `me-640w.jpg` -- 2x retina displays
- `me.webp` / `me.jpg` -- original full-size (not served to users, kept as source)

To regenerate responsive variants from a new source image:

```bash
cd website/public
sips -Z 640 me.jpg --out me-640w.jpg
sips -Z 320 me.jpg --out me-320w.jpg
cwebp -q 80 me-640w.jpg -o me-640w.webp
cwebp -q 80 me-320w.jpg -o me-320w.webp
```

## SEO & Performance

- Canonical URLs, hreflang (EN/IT/x-default) in Layout.astro
- Open Graph + Twitter Card meta tags
- JSON-LD Person schema
- `@astrojs/sitemap` with i18n locale mapping
- `robots.txt` with sitemap pointer
- Cloudflare `_headers` for cache control (immutable 1yr for images, 1 day for PDFs/sitemap)
- Google Fonts loaded async (preload + onload swap) with noscript fallback
- `fetchpriority="high"` on LCP hero image

## Keeping EN/IT in sync

Content changes (new roles, updated skills, etc.): edit the relevant JSON file in `website/src/content/`, both the `en` and `it` keys, and keep it consistent with `website/public/cv.pdf`.

## Cloudflare Pages deployment

Push to `main` triggers the CI workflow. Requires these GitHub secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The Pages project name is `ylenia-ferrara-cv` (hardcoded in the workflow).

## Accessibility

- WCAG AA contrast: `--violet` (#9862DD, 4.10:1) used only for large text/decorative; `--violet-dark` (#7340BB, 6.60:1) for small text (section labels)
- All interactive elements have visible focus states
- Semantic HTML throughout
- Alt text on images, aria-labels on icon-only links
