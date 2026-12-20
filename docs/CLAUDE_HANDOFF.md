# Claude / Agent Handoff (Pointer Only)

All authoritative architecture, privacy, command, design-system, and deployment rules for `fatimahjalid.com` live in [`../AGENTS.md`](../AGENTS.md) (`CLAUDE.md` is `@AGENTS.md`). Post-deploy verification lives in [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md).

- **Mac mini checkout:** `/Users/homelab/Documents/Projects/fatimahjalid-website` (SSH push via `Zulqar-sentinel`).
- **MacBook Air checkout:** `~/Documents/Projects/Personal Website` (`gh` HTTPS push via `rumi-j`).
- **Pre-push check:** `npm run check && npm run build` (plus `node scripts/site-check.mjs` against preview server); never commit `private/source-documents/` or expose CV files in `public/`/`dist/`.
- **Quick skill:** `.agents/skills/site-update/SKILL.md`.
