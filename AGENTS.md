# AGENTS.md

Guidance for coding agents working in this repository.

## Project

Detofa Bible Trivia — a **Next.js** app (App Router) that serves both the **web UI** and the **HTTP API** for a multilingual Catholic daily-verse and weekly-trivia product (English, French, Swahili). The Flutter client lives in `../Detofa bible trivia` and uses the same API contract.

One process, one port: Next.js serves pages and `/api/*` (plus `/health`). Do not add NestJS, Express, or a second backend process.

| Surface | Location |
|---|---|
| Web UI | `app/` (pages), `components/`, `lib/` (client helpers) |
| API | `app/api/**/route.ts`, `app/health/route.ts` |
| Domain / DB | `lib/server/` (services, models, calendar, seed) |

## Before changing code

1. Read this file for endpoints, fallbacks, and week/calendar rules.
2. Put route handlers under `app/api/.../route.ts`. Keep handlers thin: parse input, call `lib/server` services, return JSON.
3. Match existing App Router / component patterns for UI work.
4. Do not introduce a new ORM, auth system, framework, or port unless the user asks.

## Architecture rules

- **Route handlers** validate query/body/headers and delegate to services in `lib/server/`.
- **Services** own queries, caching, Bible API fetches, and fallbacks.
- Sequelize models live under `lib/server/database/`. Register every new model in the models index and ensure DB init loads it.
- Errors return `{ success: false, statusCode, error, message, path }` with the correct HTTP status.
- Language: `en` | `fr` | `sw`. Resolve via shared `resolveClientContext` (query `lang` / `language`, then `Accept-Language`, then default `en`).
- Week start is Monday (`getIsoWeekStart`). Persist `weekStartDate` as `YYYY-MM-DD`.

## API compatibility

The Flutter client is already written. Keep these aliases working:

- `GET /api/verses/today` = `GET /api/verses/daily`
- `POST /api/trivia/scores` accepts `{ correct, total, percentage, languageCode, weekId }`
- Verse JSON must include `id`, `text`, `reference`, `versionCode`, `bookmarked`, `date`
- Trivia JSON must include `id`, `prompt` (or `question`), `options`, `correctIndex` or `correctAnswer`, `explanation`
- Version JSON must include `code`, `name`, `language` or `languageCode`
- Lists may be a raw array or wrapped as `{ questions }` / `{ versions }` — the client unwraps `data`, `items`, `questions`, `versions`

Do not remove query/header fallbacks: `lang`, `version`, `Accept-Language`, `X-Bible-Version`.

### Required routes

| Method | Path |
|---|---|
| `GET` | `/health` |
| `GET` | `/api/bible-versions` |
| `GET` | `/api/verses/daily` |
| `GET` | `/api/verses/today` |
| `GET` | `/api/verses/daily/quiz` |
| `POST` | `/api/verses/:id/bookmark` |
| `GET` | `/api/trivia/weekly` |
| `GET` | `/api/trivia/bible` |
| `POST` | `/api/trivia/submit` |
| `POST` | `/api/trivia/scores` |

## Database

- Production dialect is PostgreSQL.
- Local `.env` uses SQLite (`data/detofa.sqlite`) so agents can run without Docker.
- Prefer `DataType.STRING` for language and `DataType.JSON` for trivia options so both dialects work.
- `DB_SYNC=true` in development. Do not assume migrations exist yet.
- Seed data is idempotent (`findOrCreate`). After changing seed files, restart `npm run dev` or run `npm run seed`.

## Calendar / content

- Liturgical engine: `lib/server/calendar/liturgical-year.ts` (Easter, Advent, OT week numbers)
- Day resolver + titles: `lib/server/calendar/liturgical-calendar.ts`
- Roman Lectionary Gospels: `lib/server/calendar/lectionary.ts`
- Daily verse text is fetched from open Bible APIs for that day’s Gospel, then cached
- Trivia generation prompts live under `lib/server/calendar/prompts/`
- Keep Catholic liturgical titles, Scripture citations, and explanations theologically careful. Do not invent feast dates.

## Runtime

- App port is **6060** (`next dev --port 6060` / `next start --port 6060`) so Flutter and cloudflared keep the same base URL.
- cloudflared ingress must target `http://127.0.0.1:6060`.
- Frontend contract: `docs/FRONTEND.md` + `docs/openapi.json`. Keep them in sync when routes or response shapes change. Prefer generating from route metadata / OpenAPI helpers; never hand-edit those files casually.
- Non-production startup should auto-seed when safe.
- `npm run tunnel` starts a Cloudflare quick tunnel. `cloudflared/config.yml` is the named-tunnel template.
- Do not commit `.env`, `data/*.sqlite`, or Cloudflare credential JSON.
- The web client uses `NEXT_PUBLIC_API_BASE_URL=/api` (same origin — no proxy to another backend).

### Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Next.js on **6060** (UI + API) |
| `npm run build` / `npm start` | Production build and serve on **6060** |
| `npm run seed` | Idempotent DB seed |
| `npm run docs` | Regenerate `docs/FRONTEND.md` + `docs/openapi.json` |
| `npm run tunnel` | Cloudflare quick tunnel → `:6060` |

## What not to do

- Do not add NestJS, Express, or a separate API process.
- Do not proxy `/api` to another origin in normal local/prod setup.
- Do not add README sprawl, unused packages, or comment-only diffs.
- Do not commit secrets.
- Do not force-push or change git config.
- Do not generate exploit/PoC code.
- Do not silently change the public API contract the Flutter app depends on.

## Verification

After API or shared-server changes:

1. `npm run dev` (port **6060**).
2. Exercise at least:
   - `GET http://127.0.0.1:6060/health`
   - `GET http://127.0.0.1:6060/api/verses/daily?lang=en&version=KJV`
   - `GET http://127.0.0.1:6060/api/trivia/weekly?lang=en`
   - `GET http://127.0.0.1:6060/api/bible-versions`
3. If you change routes or response shapes, update `docs/FRONTEND.md` / `docs/openapi.json` in the same change set (`npm run docs` when available).
4. If you touch calendar/seed content, confirm all three languages still return questions for the current ISO week.
5. Open `http://127.0.0.1:6060` and confirm the UI loads verse/quiz data from same-origin `/api`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
