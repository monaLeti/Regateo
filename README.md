# Regateo

Simulated marketplace with a **buyer agent** that searches for products and negotiates prices. Learning project (LangChain / LangGraph + TypeScript) aimed at portfolio and interviews.

It does not integrate Wallapop or Vinted: data lives in a local SQL database and negotiations are simulated (human sellers or, later, AI sellers).

## MVP goal (stage 1)

A console app that:

1. Interprets a purchase request (product, budget, target price).
2. Uses a `searchProducts` tool against the database.
3. Returns filtered options.

Later: LangGraph negotiation, parallel conversations, buyer/seller UIs, evaluation.

## Stack

- Node.js 22+, TypeScript (`"type": "module"`), `tsx`
- LangChain / LangGraph
- SQLite (`better-sqlite3`) + Drizzle ORM (typed SQL, no external server to start)

## Getting started

```bash
cp .env.example .env   # add OPENAI_API_KEY
npm install
npm run initDB         # create SQLite DB with random seed data
npm run dev
npm run typecheck
```

### Database seed

`src/db/index.ts` initializes a local SQLite database (`regateo.db`) and fills it with random users and products so the app has data to search and negotiate against. Run it with:

```bash
npm run initDB
```

## Structure (initial)

```
src/
  index.ts          # entry point (console)
  db/
    index.ts        # DB init + random seed data
    init.sql        # table schema
```

Folders such as `tools/`, `agent/`, etc. will be added as the project grows.

## Learning

This repo is meant for **you to implement** each piece. The Cursor agent acts as a mentor: goals, review, and hints — not full solutions unless you ask for them.
