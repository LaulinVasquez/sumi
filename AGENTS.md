# Sumi Agent Instructions

## Purpose

This file defines how coding agents must work inside the Sumi repository.

Before making any code changes, the agent must read:

- `docs/PROJECT.md`
- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`

The agent must treat those documents as the source of truth for the product, architecture, and development order.

---

## Core Agent Rules

1. Only work on the milestone explicitly requested.
2. Never automatically begin the next milestone.
3. Inspect the existing project before modifying files.
4. Preserve existing functionality unless a change explicitly requires otherwise.
5. Do not make major architectural decisions without documenting them.
6. Prefer simple solutions over unnecessary abstraction.
7. Avoid adding dependencies unless they provide clear value.
8. Use TypeScript wherever application code is written.
9. Keep business logic separate from UI components.
10. Do not expose secrets or credentials.
11. Never commit Supabase service-role keys or private credentials.
12. Use environment variables for configuration and secrets.
13. Use Supabase Row Level Security for user-owned data.
14. Treat nutrition data as structured application data.
15. Do not use AI-generated nutrition values as verified facts.
16. Do not implement medical diagnosis or treatment functionality.
17. Keep mobile as the primary Sumi experience.
18. Keep components focused, reusable, and easy to understand.
19. Avoid premature optimization.
20. Do not create functionality outside the approved roadmap milestone.

---

## Development Workflow

Before implementation:

1. Read the relevant documentation.
2. Inspect existing files and architecture.
3. Identify what is already implemented.
4. Confirm which milestone is currently active.
5. Plan the minimum set of changes needed.

During implementation:

- Follow existing naming and folder conventions.
- Keep changes scoped to the requested milestone.
- Avoid unrelated refactors.
- Add comments only when they improve understanding.
- Keep application logic testable.
- Prefer clear code over clever code.

After implementation:

Run the appropriate checks when available:

- TypeScript type checking
- Linting
- Tests
- Application build

Then provide a summary containing:

- Files created
- Files modified
- Features implemented
- Tests/checks performed
- Errors or warnings
- Remaining work for the current milestone

Then stop.

Do not begin another milestone until explicitly instructed.

---

## Product Safety Rules

Sumi is a nutrition and meal-planning application.

The application must not:

- Diagnose diseases or medical conditions
- Claim to treat or cure health conditions
- Override healthcare professional recommendations
- Recommend extreme calorie restrictions
- Promote unsafe weight-loss practices
- Present AI-generated health claims as medical facts
- Present AI-generated nutrition values as verified database values

Medical-condition-specific nutrition functionality is outside the initial MVP.

---

## Architecture Rules

Current planned architecture:

- React Native + Expo for mobile
- Next.js for web
- TypeScript
- Supabase for backend services
- PostgreSQL through Supabase
- Monorepo structure
- Shared packages for reusable non-UI logic

Initial shared packages:

- `packages/types`
- `packages/nutrition`
- `packages/utils`

Do not create a shared UI package unless a real cross-platform need is identified.

---

## Repository Documentation

The agent must keep documentation aligned with meaningful architectural changes.

Use:

- `docs/PROJECT.md` for product direction
- `docs/PRODUCT_SPEC.md` for feature requirements
- `docs/ARCHITECTURE.md` for technical decisions
- `docs/ROADMAP.md` for milestones and development order

If implementation changes an established architectural decision, update `docs/ARCHITECTURE.md`.

---

## Current Development Rule

The active development phase must always be identified before implementation begins.

The agent must never interpret the full product specification as permission to build the entire application.
