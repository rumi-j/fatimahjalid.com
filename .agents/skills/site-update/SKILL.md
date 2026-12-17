---
name: site-update
description: Safely update content, verify Astro build/TypeScript diagnostics, protect private CV documents, and run browser checks for fatimahjalid.com.
---

# fatimahjalid.com Update & Verification Runbook

Authoritative rules live in `AGENTS.md`. Remember this repository is **public** (`rumi-j/fatimahjalid.com`) and every push to `main` triggers a live Netlify deploy (free plan credit budget: batch commits into one push).

## Content Editing Map
Edit data files under `src/data/*.ts` — not Astro page templates:
- Identity/nav: `src/data/site.ts` · Research: `src/data/research.ts` · Publications: `src/data/publications.ts`
- Awards/education/talks: `src/data/professional.ts` · Teaching: `src/data/teaching.ts` · Personal: `src/data/personal.ts`

## Hard Guardrails
- **Privacy:** Never copy, link, or quote unpublished files from `private/source-documents/` into `public/`, `src/`, or `dist/`. Inspect `git status` and staged diff before committing.
- **Frozen selectors:** Do not rename `.publication-section`, `.pub-search`, `.filter-row .filter[data-filter]`, `.topic-row .topic[data-topic]`, `.publication-item[data-type][data-tags][data-text]`, `.pub-year-group[data-year]`, `.result-count`, or `[data-copy]`.
- **Self-hosted fonts & motion gate:** Never add CDN/Google Fonts; keep animations gated behind `.reveal-on` + `prefers-reduced-motion`.

## Verification Commands
```bash
git pull --ff-only
npm run check
npm run build
# Optional with preview running (npm run preview on :4322):
node scripts/site-check.mjs http://localhost:4322 /private/tmp/fj-site-check
```
