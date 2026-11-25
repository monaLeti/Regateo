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
npm run dev
npm run typecheck
```

## Structure (initial)

```
src/
  index.ts          # entry point (console)
```

Folders such as `db/`, `tools/`, `agent/`, etc. will be added as the project grows.

## Learning

This repo is meant for **you to implement** each piece. The Cursor agent acts as a mentor: goals, review, and hints — not full solutions unless you ask for them.
