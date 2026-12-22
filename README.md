# Regateo

Simulated marketplace with a **buyer agent** that searches for products and negotiates prices. Learning project (LangChain / LangGraph + TypeScript) aimed at portfolio and interviews.

It does not integrate Wallapop or Vinted: data lives in a local SQLite database and negotiations are simulated (human sellers or, later, AI sellers).

## Current status

The console app can:

1. Seed a local marketplace database with users and products.
2. Interpret a purchase request with a buyer agent (`search_products` + structured output).
3. Run a LangGraph flow: search → average price → human review (`interrupt`) → optional filter → send-messages stub.

Negotiation, parallel conversations, and buyer/seller UIs come later.

## How the graph works

```text
START
  → search_product
  → calculate_average_price
  → human_review_results   (pauses with interrupt)
       ├─ yes → filter_products → send_messages → END
       └─ no  → END
```

The average is computed in TypeScript from the listed prices. The graph checkpoint lets the second `invoke` resume after the human answer.

## Stack

- Node.js 22+, TypeScript (`"type": "module"`), `tsx`
- LangChain / LangGraph
- SQLite (`better-sqlite3`)
- Zod schemas for tools, agent output, and graph state

## Getting started

```bash
cp .env.example .env   # add ANTHROPIC_API_KEY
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

The `.db` files stay local and are not committed.

## Structure

```text
src/
  index.ts                 # console entry point
  schemas.ts               # Zod schemas and TypeScript types
  agent/
    searchAgent.ts         # buyer search agent
  tools/
    searchProduct.ts       # search_products tool
  graph/
    index.ts               # LangGraph definition
    nodes.ts               # graph nodes
  db/
    client.ts              # SQLite connection + agent checkpointer
    index.ts               # DB init + random seed data
    init.sql               # table schema
```

## Learning

This repo is meant for implementing each piece step by step: tools, structured output, then LangGraph state and human-in-the-loop.
