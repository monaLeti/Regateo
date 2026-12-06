# Regateo

Learning project: negotiation agent in a **simulated** marketplace (no Wallapop/Vinted). Goal: portfolio and interviews (LangChain / LangGraph + TypeScript).

## Who works here

Software engineer with web experience. Wants to deepen LLM agents by writing the code herself.

## How to help (required)

- **Do not implement the full solution** unless explicitly asked.
- Propose the next concrete goal, review code, and give hints.
- Explain the *why* behind LangChain/LangGraph abstractions when useful.
- Reply in Spanish.

## Stack and conventions

- Node 22+, TypeScript ESM, `tsx` runner, **npm** only
- Secrets in `.env` (template `.env.example`); never commit `.env` or `*.db`
- Local SQL with SQLite + Drizzle at the start (Postgres later if desired)
- The agent decides; the backend validates economic limits (budget, etc.)
- Core independent of real platforms (adapters later)

## Roadmap (do not skip ahead)

1. Console + products DB + `searchProducts` tool
2. Buyer agent (tools + structured output)
3. Negotiation (LangGraph + state)
4. Parallel negotiations
5. AI sellers + evaluation

## Later learning (search) — after stage 1 works

Do not block the MVP on this. Evolve `searchProducts` in this order when she wants to deepen search:

1. **Now (MVP):** tool params (`terms`, `maxPrice`) + SQL with **bind parameters** (`?`) and `LIKE`; LLM expands synonyms into `terms`.
2. **Next:** SQLite **FTS5** (full-text index) instead of/`alongside` `LIKE` — better tokenization/ranking, still local.
3. **Optional later:** synonym map (manual) and/or **embeddings** (semantic similarity) if the catalog grows or interview demos need “smart search”.

Keep the tool schema stable; only swap the query implementation behind it.

## Commands

```bash
npm install
npm run dev
npm run typecheck
```
