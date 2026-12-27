# Setup Guide

## Requirements

- Node.js 20 or newer
- npm
- PostgreSQL 16 for production deployments; local development can use PostgreSQL or the PGlite fallback
- Optional: MongoDB and Redis
- Optional: Python 3.12 for model retraining or the FastAPI service

The desk runs locally without PostgreSQL, MongoDB, or Redis. In that case it uses PGlite, SQL note fallback, and an in-memory cache.

## Install

```bash
git clone https://github.com/PreetiCodeweb/LedgerMind---A-CRUD-app.git
cd LedgerMind---A-CRUD-app
npm install
cp .env.example .env.local
```

Edit `.env.local` only if you have real connection strings or an OpenAI key.

## Local data stores

```bash
docker compose up -d postgres mongo redis
```

The compose file uses local demo credentials `ledgermind` / `ledgermind`. PostgreSQL is the system of record. MongoDB and Redis remain optional.

## Start the desk

```bash
npm run dev
```

Open [http://127.0.0.1:43127](http://127.0.0.1:43127).

If port 43127 is already taken:

```bash
npx next dev -H 127.0.0.1 -p 43129
```

## Optional FastAPI service

```bash
python3 -m venv api/.venv
api/.venv/bin/pip install -r api/requirements.txt
api/.venv/bin/uvicorn api.main:app --host 127.0.0.1 --port 43128
```

This service needs a working PostgreSQL database. The Next.js UI does not call it.

## Retrain models

```bash
python3 -m venv api/.venv
api/.venv/bin/pip install -r api/requirements.txt
api/.venv/bin/python ml/train.py
```

`api/requirements.txt` includes scikit-learn and numpy.

## Tests

Start the desk first, then:

```bash
LEDGERMIND_URL=http://127.0.0.1:43127 npm test
```

ML artifact tests do not need the server. API and chatbot tests do.

```bash
npm run lint
npm run typecheck
```

## Production build

```bash
npm run build
npm start
```

`npm run build` runs `next build` and then `scripts/migrate.mjs`. The migrate script is a no-op unless `DATABASE_URL` is set.

`npm start` listens on `0.0.0.0` and `PORT`, or `43127` when `PORT` is unset. Open [http://127.0.0.1:43127](http://127.0.0.1:43127) for a local production check.

Published hosting steps are in [DEPLOYMENT.md](DEPLOYMENT.md).
