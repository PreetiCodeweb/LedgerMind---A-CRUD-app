# Development Log

This log records work that actually happened on the local LedgerMind project. It does not invent earlier history. The GitHub repository was empty before this publication, so these milestones are reconstructed from the working tree and the local development session on 25 December 2026.

## 25 December 2026

### Desk application present

The working tree already contained a Next.js research desk with clients, portfolios, notes, tickets, risk, assistant, and audit pages; SQL migrations; optional MongoDB and Redis; seed data; and an optional FastAPI service.

### Platform functionality

The desk was extended so pages perform real reads and writes: client and portfolio maintenance, holdings, notes, tickets, risk scoring, audit, and assistant confirmations. Ticket priority and client risk moved onto trained models stored in `ml/models.json`.

### Assistant grounding

The assistant was changed from a narrow keyword path to intent classification, authorized tools, conversation memory, and confirmation-gated writes. Follow-up questions such as listing clients with portfolios, asking for a few names, and then naming John resolve against stored records.

### Tests

Node tests cover API reads and writes, a multi-turn chatbot suite, and checked-in model metrics.

### Repository publication

The project was initialized as a Git repository, documented, and prepared for the empty GitHub repository `PreetiCodeweb/LedgerMind`. Local databases, caches, and dumps were excluded from version control.

### License

The owner confirmed the MIT License, and `LICENSE` was added.

### Next.js architecture cleanup

Pages were converted from client-side API fetches to Server Components that load desk records on the server. Interactive forms, filters, charts, and the assistant chat remain Client Components. Cursor publishing files were removed. Documentation was updated to describe PostgreSQL as the system of record, PGlite as the local fallback, and MongoDB and Redis as optional stores.

### Publication to LedgerMind---A-CRUD-app

The cleaned Git history and the Next.js architecture updates were published to the empty GitHub repository `PreetiCodeweb/LedgerMind---A-CRUD-app`.

## 27 December 2026

### Render Free deployment preparation

Production start was changed to listen on `0.0.0.0` and `PORT`. A `render.yaml` Blueprint was added for one free Next.js web service and one free PostgreSQL database. Deployment notes now describe Render Free sleep behavior and the 30-day free Postgres limit.

### Hosted desk updates

Client create and edit now reject invalid email addresses in the form and the API. Role switching reloads the current route so navigation and page access match the new role. Tickets gained `scheduled_at`, and admins have an `/admin` dashboard for tomorrow and upcoming work. Database connection status was removed from the sidebar.
