# LedgerMind

LedgerMind is a financial research operations desk. Analysts keep clients, portfolios, research notes, and support tickets in one workspace. Trained models score client risk and ticket priority. LedgerMind AI answers desk questions from stored records, and assistant-drafted writes wait for confirmation.

The hosted desk is ready to open. Use the walkthrough below to move through each page, then use the setup sections if you want to run the same application locally.

## Links

- Live app: [https://ledgermind-0f39.onrender.com](https://ledgermind-0f39.onrender.com)
- GitHub repository: [https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app](https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app)
- Health check: [https://ledgermind-0f39.onrender.com/api/health](https://ledgermind-0f39.onrender.com/api/health)

## What LedgerMind is for

Research operations work is split across client files, portfolio books, notes, and tickets. LedgerMind gives the desk one place to inspect those records, see which clients and tickets need attention, and ask follow-up questions. Answers stay grounded in the database. The assistant reads stored clients, holdings, notes, and ticket history.

## Demo roles

The current session is a demo cookie role. There is no password login. Open the name chip in the top-right corner and choose Analyst, Ops lead, or Admin.

- **Analyst** can use the overview, clients, portfolios, notes, tickets, risk monitor, and assistant. Audit Logs stay hidden, and `/audit` redirects to the overview.
- **Ops lead** can use the same desk pages and can open Audit Logs. The Admin page stays hidden.
- **Admin** can open Audit Logs and the Admin dashboard of tomorrow and upcoming tickets.

Deleting a client is limited to ops leads and admins. Assistant writes still require confirmation for every role.

![Role switcher with Analyst, Ops lead, and Admin](assets/screenshots/role-switch.png)

## Website walkthrough

Open the [live app](https://ledgermind-0f39.onrender.com). The left sidebar is the desk map. The top bar searches clients and portfolios, or sends a question to the assistant. The screenshots below were taken from the live desk at a desktop width.

### 1. Overview

The overview is the starting page. It greets the signed-in user and shows live counts for active clients, portfolios, open tickets, and high-risk clients. Below that, the desk shows sector allocation from holdings, a priority queue of open tickets, a shortcut into the assistant, risk distribution, and recent activity.

Use **View All** to jump to Support Tickets, or **Ask AI Assistant** to open the chat.

![LedgerMind overview with live desk counts and priority queue](assets/screenshots/dashboard.png)

### 2. Clients

Open **Clients** to search the book, filter by risk, and sort by risk, name, or city. Each row shows the client name, ID, email, tier, city, and current risk label. Select **Add client** to create a record with a name and email.

Click a client name to open the profile.

![Client list sorted by risk](assets/screenshots/clients.png)

### 3. Client profile

John Smith (`CLT-00124`) is a useful sample profile. The page shows tier, risk, illustrative book value, holdings, sector exposure, concentration, the risk score, open tickets, and research notes.

Use **Edit** to update name, email, or city. **Delete** is available on the page; the server accepts that write only for an ops lead or admin.

![John Smith client profile CLT-00124](assets/screenshots/client-profile.png)

### 4. Portfolios

Open **Portfolios** to review every book, the owning client, illustrative value, and quarter return. These values come from stored holdings. They are sample book values, not live market prices.

Enter a client ID and portfolio name to create a book. Open a portfolio name to inspect holdings and add or edit positions.

![Portfolio list with illustrative book values](assets/screenshots/portfolios.png)

### 5. Research notes

Open **Research Notes** to search notes, filter by date, and save a new note against a client ID. A portfolio ID is optional. Each card shows the note ID, author, client, title, and body. Use **Edit** to revise a note, or **Delete** to remove it.

![Research notes with search, filters, and the sample concentration note](assets/screenshots/notes.png)

### 6. Support tickets

Open **Support Tickets** to work the queue ranked by the ticket priority classifier. Search by text, or filter by High, Medium, and Low. To open a ticket, enter a client ID, title, and description, then select **Open ticket**.

On each ticket, **History** shows recorded events, **Assign** sets the assignee, and **Close** marks an open ticket closed.

![Support ticket queue with priority filters and ticket actions](assets/screenshots/tickets.png)

### 7. Risk monitor

Open **Risk Monitor** to review model scores for the book. The page explains that scores use concentration, drawdown, tickets, and note flags. Filter by risk label or sort by score or name. Each client card shows the score, concentration, drawdown, and the drivers that raised the score. Open a card to go to that client profile.

![Risk monitor with distribution chart and client risk cards](assets/screenshots/risk.png)

### 8. AI assistant

Open **AI Assistant** and ask about clients, portfolios, risk, notes, or tickets. A useful first question is “Show John Smith's investment portfolio.” The reply cites the records it used. Follow-up questions can reuse the current client.

If the assistant drafts a ticket write, the draft appears in **Action Preview**. Confirm the draft to save it, or cancel it to leave the desk unchanged.

![Assistant answering with John Smith's portfolio and record citations](assets/screenshots/assistant.png)

### 9. Audit logs

Switch to **Ops lead** or **Admin**, then open **Audit Logs**. The table records who changed what, including confirmed assistant writes. Analysts do not see this page in the sidebar.

![Audit logs visible to an ops lead](assets/screenshots/audit.png)

### 10. Admin dashboard

Switch to **Admin**, then open **Admin**. The page lists tomorrow’s scheduled tickets first, then other upcoming open work. Each row shows the ticket, client, assignee, scheduled time, status, and priority. Only the admin role can open `/admin`.

![Admin dashboard of tomorrow and upcoming tickets](assets/screenshots/admin.png)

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
