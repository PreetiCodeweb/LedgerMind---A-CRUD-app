# Architecture

## Application

LedgerMind is a Next.js 16 App Router application. Pages are Server Components by default. Client Components are used for navigation chrome, forms, filters, charts, and the assistant chat.

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/` | Server Component + overview view | Overview KPIs, sector allocation, priority queue, risk distribution, activity |
| `/clients` | Server Component + client desk | Search, filter, sort, create, and edit clients |
| `/clients/[id]` | Server Component + client detail | Client profile, holdings, notes, tickets, and risk |
| `/portfolios` | Server Component + portfolio desk | Portfolio list and create |
| `/portfolios/[id]` | Server Component + holding editor | Holdings create, update, and delete |
| `/notes` | Server Component + notes desk | Research note search, filter, edit, and delete |
| `/tickets` | Server Component + ticket desk | Ticket search, assignment, history, and ML priority |
| `/risk` | Server Component + risk desk | Risk board, filters, and alerts |
| `/assistant` | Server Component + chat UI | Chat, citations, and write confirmation |
| `/audit` | Server Component | Audit log for leads and admins |
| `/admin` | Server Component + admin desk | Tomorrow and upcoming tickets for admins |
| `/search` | Server Component | Cross-desk search |

Shared chrome lives in `src/components/desk`. UI primitives live in `src/components/ui`.

## Server modules

Domain logic lives in server-only modules:

- `src/lib/desk.ts` — SQL queries and writes
- `src/lib/stores.ts` — MongoDB, Redis, and fallbacks
- `src/lib/agent.ts` — assistant orchestration
- `src/lib/intent.ts` — local intent classification
- `src/lib/tools.ts` — authorized tools
- `src/lib/ml.ts` — model inference
- `src/lib/session.ts` — cookie session and role checks
- `src/lib/db.ts` — PostgreSQL or PGlite access and migrations
- `src/lib/boot.ts` — request-time seed and connection

`src/app/api/[...slug]/route.ts` handles GET, POST, PATCH, and DELETE for desk resources and the assistant. Interactive client components call these routes. Server Components call the same desk services directly.

`src/proxy.ts` blocks analyst requests to `/audit` and `/api/audit`, and blocks non-admin requests to `/admin` and `/api/admin`.

`api/main.py` is an optional FastAPI service on port 43128. It is not required to run the desk.

## Service boundaries

```text
Server Component pages
  -> bootDesk / session
  -> desk services / notes store
    -> SQL, cache, ML models

Client Components
  -> /api routes
    -> session and origin checks
    -> desk services / agent
      -> SQL, notes store, cache, ML models
```

The agent does not query the database directly for answers. It calls tools, and tools call desk services. Database credentials and `OPENAI_API_KEY` stay on the server.

## Database communication

`src/lib/db.ts` chooses a database in this order:

1. `DATABASE_URL` if set
2. Local PostgreSQL at `postgresql://ledgermind:ledgermind@127.0.0.1:5432/ledgermind` in local development
3. Embedded PGlite in `.pglite`

If `LEDGERMIND_REQUIRE_POSTGRES=1`, the process refuses the PGlite fallback when `DATABASE_URL` is missing.

Migrations in `migrations/` run on process start. `scripts/migrate.mjs` applies the same files during `npm run build` when `DATABASE_URL` is set.

MongoDB is optional for notes and chat transcripts. Redis is optional for cache entries and short-term chat memory. Both have local fallbacks.

## Request lifecycle

1. The browser requests a page or `/api/...`.
2. Proxy checks audit and admin routes against the `lm_role` cookie.
3. Server Components and API handlers call `ensureSeed()`.
4. `getSessionUser()` reads `lm_role` and `lm_name`. Missing cookies default to analyst Alex Morgan.
5. Writes check `canWrite`, the same-origin guard, and a short duplicate-submit window.
6. Client deletes and audit reads require lead or admin. The admin dashboard requires admin.
7. Successful writes append `audit_logs`.
8. API handlers return JSON with `cache-control: private, no-store`.
