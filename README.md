# LedgerMind

LedgerMind is a financial research operations desk. Analysts manage clients, portfolios, research notes, and support tickets in one workspace. Trained models score client risk and ticket priority. LedgerMind AI answers desk questions with tools that read stored records, and assistant-drafted writes wait for confirmation.

## Links

- Live app: [https://ledgermind-0f39.onrender.com](https://ledgermind-0f39.onrender.com)
- GitHub repository: [https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app](https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app)
- Health check: [https://ledgermind-0f39.onrender.com/api/health](https://ledgermind-0f39.onrender.com/api/health)

## Problem

Research operations work is split across client files, portfolio books, notes, and tickets. Analysts need a single place to inspect those records, see which clients and tickets need attention, and ask follow-up questions without leaving the desk.

## Why LedgerMind exists

LedgerMind keeps the operating records, the risk and priority scores, and the assistant in one application. Answers are grounded in the database. The assistant does not invent clients, holdings, or ticket history.

## Key features

- Overview with live client, portfolio, ticket, and high-risk counts
- Client search, filters, profiles, create, update, and restricted delete
- Portfolio books and holding create, update, and delete
- Research notes with search, filters, and edit
- Tickets with assignment, history, and model-scored priority
- Risk monitor driven by the ridge risk model
- Assistant with intent classification, tools, conversation memory, citations, and write confirmation
- Audit log for leads and admins
- Admin dashboard of tomorrow and upcoming scheduled tickets
- SQL system of record with PostgreSQL, plus a local PGlite fallback
- Optional MongoDB for notes and chats, with SQL fallback
- Optional Redis for cache and short-term memory, with process-memory fallback
- Optional OpenAI tool loop; the local planner runs when no key is set

## System architecture

LedgerMind is one Next.js App Router process. Server Components load desk records on the server. Client Components handle forms, filters, charts, and the assistant chat. Database access, model inference, and agent execution stay in server-only modules under `src/lib`.

```mermaid
flowchart TD
  User[Financial analyst] --> Pages[Next.js Server Components]
  User --> ClientUI[Client Components]
  Pages --> Services[Server desk services]
  ClientUI --> API[Next.js API routes]
  API --> Agent[AI agent]
  API --> Services
  Agent --> Intent[Intent router]
  Intent --> Tools[Agent tools]
  Tools --> Services
  Services --> DB[(PostgreSQL or PGlite)]
  Services --> Cache[Redis or memory cache]
  Services --> Notes[MongoDB or SQL notes]
  Models[ml/models.json] --> Risk[Risk monitor]
  Models --> Priority[Ticket priority]
  Risk --> Services
  Priority --> Services
```

PostgreSQL is the system of record. Local development uses PostgreSQL when it is reachable, otherwise embedded PGlite with the same migrations. Production deployments should set `DATABASE_URL`.

MongoDB and Redis are optional. Notes and chats fall back to SQL. Cache and short-term memory fall back to process memory.

## Working flow

1. An analyst opens a desk page or asks the assistant a question.
2. A Server Component or `/api` route loads the cookie session and desk records on the server.
3. Pages render clients, portfolios, notes, tickets, or risk from those records.
4. The assistant classifies the question, calls tools, and returns a grounded answer with citations.
5. If the assistant drafts a ticket write, the analyst confirms or cancels it.
6. Writes are stored in SQL and recorded in the audit log.

## AI agent

Default path: local intent classifier in `src/lib/intent.ts`, then tools in `src/lib/tools.ts`.

Optional path: if `OPENAI_API_KEY` is set and `LEDGERMIND_FORCE_TOOLS` is not `1`, the agent may use an OpenAI tool loop. If that path fails, the local planner runs.

Memory is stored per assistant `sessionId` in `conversation_state`. Follow-ups such as “Tell me a few names” and “John.” reuse that state.

Details: [docs/AI_AGENT.md](docs/AI_AGENT.md) and [docs/CHATBOT_WORKFLOW.md](docs/CHATBOT_WORKFLOW.md).

## ML pipelines

- Ticket priority: multinomial logistic regression
- Client risk: ridge regression on concentration, ticket volume, drawdown, and note flags

Models are trained by `ml/train.py` on a reproducible synthetic desk distribution. They are not live-market predictors. Runtime inference is in `src/lib/ml.ts`.

Details: [docs/ML_PIPELINES.md](docs/ML_PIPELINES.md).

## Database

Core entities: clients, portfolios, holdings, tickets, ticket events, research notes, chat transcripts, pending assistant actions, conversation state, and audit logs.

Clients own portfolios. Portfolios own holdings. Tickets belong to clients.

Details: [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md).

## Technology stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- PostgreSQL as the system of record
- PGlite as the local SQL fallback
- Optional MongoDB and Redis
- scikit-learn models exported to JSON
- Optional FastAPI service
- Node test runner

## Project structure

```text
LedgerMind/
  src/app/             Server Component pages and API routes
  src/components/desk/ Client Components for interactive desk UI
  src/components/ui/   Shared UI primitives
  src/lib/             Server-only desk services, agent, ML, and database access
  src/proxy.ts         Audit route protection
  api/                 Optional FastAPI service
  ml/                  Training script and model artifacts
  migrations/          SQL migrations
  scripts/             Migrate and local start helpers
  tests/               API, chatbot, and model tests
  docs/                Technical documentation
  assets/screenshots/  Application screenshots
  assets/diagrams/     Architecture diagrams
  public/              Static assets
```

## Installation

```bash
git clone https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app.git
cd LedgerMind---A-CRUD-app
npm install
cp .env.example .env.local
```

Full instructions: [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md).

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Production deployments | PostgreSQL connection |
| `DATABASE_URL_UNPOOLED` | No | Build-time migrate helper |
| `LEDGERMIND_REQUIRE_POSTGRES` | No | Refuse PGlite when set to `1` |
| `MONGO_URL` | No | Notes and chats; SQL fallback if unavailable |
| `REDIS_URL` | No | Cache and memory; process-memory fallback if unavailable |
| `OPENAI_API_KEY` | No | Optional model tool loop |
| `LEDGERMIND_FORCE_TOOLS` | No | Force the local planner |
| `LEDGERMIND_URL` | Tests | Desk base URL |

See [.env.example](.env.example).

## Local development

The pages and API start together:

```bash
npm run dev
```

Open [http://127.0.0.1:43127](http://127.0.0.1:43127).

## Deployment

A published deploy needs PostgreSQL. `render.yaml` describes a Render Free Blueprint: one Next.js web service and one free Postgres database. The service listens on `PORT` and uses `GET /api/health` for health checks.

The hosted desk is available at [https://ledgermind-0f39.onrender.com](https://ledgermind-0f39.onrender.com).

Render Free sleeps after 15 minutes without traffic, and free Postgres expires after 30 days. Details: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Optional FastAPI:

```bash
python3 -m venv api/.venv
api/.venv/bin/pip install -r api/requirements.txt
api/.venv/bin/uvicorn api.main:app --host 127.0.0.1 --port 43128
```

## Testing

Start the desk, then:

```bash
LEDGERMIND_URL=http://127.0.0.1:43127 npm test
```

Model artifact tests can run without the server:

```bash
node --test tests/ml.test.mjs
```

Type checks:

```bash
npm run typecheck
```

## API overview

Interactive writes and the assistant use `/api/*` on the same origin. Server Components read desk services directly. Reads cover overview, clients, portfolios, notes, tickets, risk, search, audit, and assistant history. Writes cover desk records and assistant confirmations.

Details: [docs/API_REFERENCE.md](docs/API_REFERENCE.md).

## Security

The current session is a demo cookie role, not a password login. `src/proxy.ts` blocks analyst access to audit routes and non-admin access to the admin dashboard. Assistant writes require confirmation. Secrets belong in environment variables, not in Git. Database credentials and the OpenAI key are read only on the server.

Details: [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Screenshots

### Overview

![LedgerMind overview](assets/screenshots/dashboard.png)

### Clients

![Client list](assets/screenshots/clients.png)

### Assistant

![Assistant answering from desk records](assets/screenshots/assistant.png)

### Risk monitor

![Risk monitor](assets/screenshots/risk.png)

## Sample records

On an empty database the desk seeds sample records, including John Smith (`CLT-00124`), Client A/B/C, and tickets such as TCK-104. Counts and high-risk labels come from the live database and the current risk model. They are not hardcoded dashboard numbers.

Holding values are illustrative book values, not live market prices.

## Documentation

- [System design](docs/SYSTEM_DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [AI agent](docs/AI_AGENT.md)
- [Chatbot workflow](docs/CHATBOT_WORKFLOW.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [ML pipelines](docs/ML_PIPELINES.md)
- [API reference](docs/API_REFERENCE.md)
- [Security](docs/SECURITY.md)
- [Setup](docs/SETUP_GUIDE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Development log](docs/DEVELOPMENT_LOG.md)

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

Third-party packages keep their own licenses. Seeded desk records are synthetic sample data generated by the application.
