# Бағыт – кәсіби бағдар

Static site (`public/`) + Supabase (auth, Postgres with Row Level Security).

- `public/` — the website (plain HTML/CSS/JS modules, no build step)
- `supabase/schema.sql` — database: roles, counselor↔student linking, promo codes, tests, chat, planner, content history
- `docs/SPEC.md` — product decisions from the owner

Free stack: GitHub Pages + Supabase free tier.

## Releasing

1. Raise the number in `public/version.json`, in `BAGYT_V` and in the `app.js` / `app.css` links in `public/index.html`.
2. Run `node scripts/preload.mjs`. It lists the start-up modules in `index.html`, so they load together. `--check` only verifies the list.
3. Run `node scripts/static-pages.mjs` (about 15 seconds) when professions, universities, grants or the applicant page changed. It rewrites the plain HTML pages in `public/mamandyq`, `universitet`, `grant`, `talapker` and `ru`, plus `sitemap.xml`. Search engines read those; do not edit them by hand. The site's address is `SITE` in that script.

## Games (`public/sim`)

Playable 3D worlds of professions: plain JS, no build step. `sim/` opens the list, `sim/#b091` opens one world at once. `SIM_WORLDS` in `public/js/app.js` lists the professions whose page shows the «Ойнау» button; add a code there with every new world. The same files are published at bagyt-sim.pages.dev.

## Bagyt College (`public/college`)

Choosing a college after grade 9 or 11: consultation, college list, admission dates and score, curator page. Plain HTML/CSS/JS. College data sits in `app.js` (`Q` = qualifications, `C` = colleges).
