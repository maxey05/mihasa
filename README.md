# Mihasa

A study app for college students. It will be a web app that you can install on Windows.

**Early work in progress.** So far there is only the tooling and a placeholder home page.

## What you need

- [Node.js](https://nodejs.org) 24 (LTS), which includes npm
- Docker, later, to run Supabase on your own computer

## Setup

In PowerShell, in the project folder:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

`.env.local` holds two settings, `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. The example values are enough for now. If one is missing, `npm run build` stops and names it.

## Commands

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Starts the development server                |
| `npm run build`     | Builds the site into `dist/`                 |
| `npm run preview`   | Serves the built site                        |
| `npm run typecheck` | Checks the TypeScript types                  |
| `npm run lint`      | Runs ESLint                                  |
| `npm test`          | Runs the unit tests                          |
| `npm run test:e2e`  | Runs the browser test against the built site |

Before the first browser test, install the browser once with `npx playwright install chromium`.

## Layout

Here now:

```
src/app/          the app and its screens
src/components/   shared interface parts
src/lib/          settings, errors and logging
src/styles/       colors and styles
tests/e2e/        browser tests
docs/adr/         decision records
```

Planned, not there yet:

```
src/ink/          drawn interface parts
src/characters/   the avatar and the mascot
src/features/     one folder for each area of the app
src/domain/       rules in plain TypeScript
src/ai/           AI requests
src/files/        reading study files
src/sound/        sounds
prompts/          AI prompts
supabase/         database and server functions
public/           icons and other static files
```
