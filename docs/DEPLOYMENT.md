# Deployment

## Actual architecture

The deployable application is the Next.js desk. It serves Server Component pages and `/api` from one Node process.

PostgreSQL is required for a published deployment. Set `DATABASE_URL`. Set `LEDGERMIND_REQUIRE_POSTGRES=1` if the process should refuse the local PGlite fallback.

MongoDB and Redis remain optional. Notes and chats fall back to SQL. Cache and short-term memory fall back to process memory.

The FastAPI container in `docker-compose.yml` is optional and is not required by the Next.js UI.

## Environment variables

| Name | Required in production | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection |
| `DATABASE_URL_UNPOOLED` | No | Used by `scripts/migrate.mjs` when set |
| `LEDGERMIND_REQUIRE_POSTGRES` | Recommended | Set to `1` to refuse PGlite |
| `MONGO_URL` | No | Notes and chat transcripts |
| `REDIS_URL` | No | Cache and chat memory |
| `OPENAI_API_KEY` | No | Optional model tool loop |
| `LEDGERMIND_FORCE_TOOLS` | No | Force the local planner |
| `PORT` | Set by the host | Listen port. Local `npm start` defaults to `43127` |

## Database requirements

- PostgreSQL that accepts the connection in `DATABASE_URL`
- Permission to create and alter the tables in `migrations/`
- Enough storage for seeded or imported desk records

On first boot with an empty `clients` table, `ensureSeed()` inserts the sample desk.

## Production build

```bash
npm ci
npm run build
npm start
```

`npm start` listens on `0.0.0.0` and `PORT`, or `43127` when `PORT` is unset. Hosted platforms such as Render set `PORT` automatically.

## Render Free

`render.yaml` defines one free Node web service and one free Render Postgres database. The Blueprint is meant for the GitHub repository `PreetiCodeweb/LedgerMind---A-CRUD-app`.

1. Push `main` to that repository.
2. In the Render Dashboard, create a new Blueprint and connect the repository.
3. Confirm the web service `ledgermind` and database `ledgermind-db`.
4. Wait for the first build. Render runs `npm ci && npm run build`, which applies `migrations/` when `DATABASE_URL` is present.
5. Open the service `onrender.com` URL.

The Blueprint sets `DATABASE_URL` from the Render database internal connection string, `LEDGERMIND_REQUIRE_POSTGRES=1`, and `LEDGERMIND_FORCE_TOOLS=1`. Leave `MONGO_URL`, `REDIS_URL`, and `OPENAI_API_KEY` unset unless those optional services are actually provisioned.

Health checks use `GET /api/health`.

Render Free limitations that apply to this demo:

- The web service sleeps after 15 minutes without inbound traffic and takes about a minute to wake.
- Free Postgres expires 30 days after creation. Export any records you need before that date.
- Local filesystem changes are lost on restart or spin-down. Desk records persist only in PostgreSQL.

This is a public demo host. It is not an always-on production deployment.

## Docker notes

`docker-compose.yml` starts Postgres, Mongo, Redis, and the optional FastAPI service. It does not define a Next.js service. Run the Node app separately.

Replace the compose demo password before using those containers outside a local machine.

## Health check

`GET /api/health` returns store status for postgres, mongodb, and redis.
