# Sumi

**Know what to eat. Understand why. Know what it costs.**

Sumi is a mobile-first nutrition and meal-planning application that helps users translate nutrition goals into practical meals, grocery plans, and food budgets.

## Project Status

Sumi is currently in early development.

Current milestone:

**Milestone 0.1 — Repository & Monorepo Foundation**

## Planned Stack

- React Native
- Expo
- Next.js
- TypeScript
- Supabase
- PostgreSQL

## Repository Structure

```text
apps/
  mobile/
  web/

packages/
  types/
  nutrition/
  utils/

supabase/

docs/
  PROJECT.md
  PRODUCT_SPEC.md
  ARCHITECTURE.md
  ROADMAP.md
```

## Documentation

See:

- `AGENTS.md` — coding agent instructions
- `docs/PROJECT.md` — product vision
- `docs/PRODUCT_SPEC.md` — product requirements
- `docs/ARCHITECTURE.md` — technical architecture
- `docs/ROADMAP.md` — development milestones

## Development

### Prerequisites

- Node.js 20 or newer
- pnpm 10 or newer

### Local setup

```bash
pnpm install
pnpm check
```

The root scripts run tasks across all workspace packages when those tasks exist:

- `pnpm dev` — start package development tasks in parallel
- `pnpm build` — build all configured packages
- `pnpm test` — run package tests
- `pnpm typecheck` — run the shared TypeScript project check
- `pnpm lint` — lint repository JavaScript and TypeScript
- `pnpm format:check` — verify formatting
- `pnpm check` — run type checking, linting, and formatting checks

The application directories are placeholders during Milestone 0.1. Mobile and web application bootstrapping occurs in Milestones 0.2 and 0.3 respectively.
