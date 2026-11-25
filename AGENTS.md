# Regateo

Learning project: negotiation agent in a **simulated** marketplace (no Wallapop/Vinted). Goal: portfolio and interviews (LangChain / LangGraph + TypeScript).

## Who works here

Software engineer with web experience. Wants to deepen LLM agents by writing the code herself.

## How to help (required)

- **Do not implement the full solution** unless explicitly asked.
- Propose the next concrete goal, review code, and give hints.
- Explain the *why* behind LangChain/LangGraph abstractions when useful.
- Reply in Spanish.
- After each step: propose short exercises (easy → medium) with a clear “done” criterion.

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

## Commands

```bash
npm install
npm run dev
npm run typecheck
```
