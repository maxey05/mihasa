# ADR-11: Hosting

## Context
Mihasa ships as a static single-page app (a Vite build) and may become a paid product. The host must allow commercial use on its free tier, serve `index.html` for unknown paths so client-side routes work on a direct visit, and give a preview URL for every pushed branch.

## Decision
Host on Cloudflare Pages.

Reasons:
- Its free tier permits commercial use. Vercel's free Hobby tier is limited to non-commercial use, which would force a paid plan or a migration the moment Mihasa charges for Pro.
- It builds a preview deployment for each branch.

SPA fallback: Cloudflare Pages serves `index.html` for unknown paths automatically when the project has no top-level `404.html`. No `_redirects` file is added on purpose: a catch-all rule such as `/* /index.html 200` triggers the Pages infinite-loop warning. Do not add a top-level `404.html`.

## Consequences
- AC-001-11 (a pushed branch produces a preview URL, and `/does-not-exist` serves the app) is verified later, once the repository is connected to Cloudflare Pages.
- Build settings for Pages: command `npm run build`, output directory `dist`, and the two public variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set in the Pages project.
- Moving to another static host later is a small change because the app is plain static files.
