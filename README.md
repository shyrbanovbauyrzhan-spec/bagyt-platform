# BAĞYT · Кәсіби бағдар беру платформасы

Static site (`public/`) + Supabase (auth, Postgres with Row Level Security).

- `public/` — the website (plain HTML/CSS/JS modules, no build step)
- `supabase/schema.sql` — database: roles, counselor↔student linking, promo codes, tests, chat, planner, content history
- `docs/SPEC.md` — product decisions from the owner

Free stack: GitHub Pages + Supabase free tier.

## Releasing

1. Raise the number in `public/version.json`, in `BAGYT_V` and in the `app.js` / `app.css` links in `public/index.html`.
2. Run `node scripts/preload.mjs`. It lists the start-up modules in `index.html`, so they load together. `--check` only verifies the list.
