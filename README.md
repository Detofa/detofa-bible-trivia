# Detofa Bible Trivia

Next.js app (App Router) for Detofa Catholic daily verse and weekly trivia (English, French, Swahili). One process serves the **web UI** and the **API**. The Flutter client uses the same API contract.

## Run

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:6060](http://127.0.0.1:6060). API routes live under `/api`; health is at `/health`.

Local DB uses SQLite (`data/detofa.sqlite`). Set `DB_DIALECT=postgres` in `.env` for production.

## Layout

- `app/`, `components/`, `lib/` — UI
- `app/api/`, `app/health/` — Route Handlers
- `lib/server/` — domain services, DB, calendar, seed
- `docs/` — OpenAPI / Flutter contract
