# CV EN Marketing Variant — Design

## Purpose

Ylenia currently has one English CV positioned as a Corporate Communication /
CSR specialist. She wants a second English variant, built from the same
experience and facts, but positioned to speak more directly to marketing
roles (recruiters/ATS reading for "marketing" rather than "communication").

This is scoped to the LaTeX CV only. The Astro/Keystatic website content is
out of scope.

## Approach

Add a fully separate LaTeX entrypoint and section directory, mirroring the
pattern already started for the Italian variant (`cv_it_alt.tex` +
`cv_it_alt/`):

- `latex/cv_en_alt.tex` — new entrypoint, copy of `cv_en.tex` with
  `\position{Marketing & Communication Specialist}`.
- `latex/cv_en_alt/summary.tex` — rewritten to lead with marketing framing
  (campaigns, digital channels, content, performance tracking), with CSR
  reduced to a supporting skill rather than the opening line.
- `latex/cv_en_alt/experience.tex` — same 4 roles, same companies, same
  dates. Bullets reordered/reworded to foreground already-present
  marketing-relevant work (LinkedIn/editorial planning, campaign
  optimization, digital communication strategy, rebranding, website
  migration, dashboards/GA4). No new facts invented; CSR/governance content
  stays but is de-emphasized.
- `latex/cv_en_alt/skills.tex` — same skill items, `Marketing` category
  moved before `Communication`.
- `latex/cv_en_alt/education.tex`, `latex/cv_en_alt/certification.tex` —
  unchanged copies (just referenced from the new entrypoint).

`latex/Makefile` gets a new `en-alt: cv_en_alt.pdf` target following the
existing `cv_en.pdf` / `cv_it.pdf` pattern. It is NOT added to the default
`all`/`en` targets — built on demand via `make en-alt`, consistent with the
Italian alt variant not being wired into `all` either.

## Out of scope

- Website/Keystatic content (`website/src/content/*.json`)
- Any change to the existing `cv_en/` (original variant stays untouched)
- Finishing/fixing the pre-existing uncommitted `cv_it_alt` work (left as-is)

## Testing / verification

- `cd latex && make en-alt` builds `cv_en_alt.pdf` without errors.
- Visual check of the generated PDF (page count, no overfull warnings beyond
  what the original already has).
