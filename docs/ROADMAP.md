# Sumi Development Roadmap

## Development Philosophy

Sumi will be built incrementally.

Each milestone should produce a working and understandable improvement.

The coding agent must never automatically continue to the next milestone.

---

# Phase 0 — Project Foundation

Goal:

Create a stable development environment before building product functionality.

## Milestone 0.1 — Repository & Monorepo Foundation

- [x] Confirm repository structure
- [x] Configure workspace/monorepo tooling
- [x] Create root `package.json`
- [x] Configure shared TypeScript settings
- [x] Configure linting
- [x] Configure formatting if needed
- [x] Confirm scripts work from repository root
- [x] Update README with local setup instructions

No Sumi product features should be built in this milestone.

---

## Milestone 0.2 — Mobile Application Bootstrap

- [ ] Create Expo React Native application
- [ ] Configure TypeScript
- [ ] Confirm development server runs
- [ ] Establish mobile folder structure
- [ ] Add basic placeholder application screen

Do not add product functionality yet.

---

## Milestone 0.3 — Web Application Bootstrap

- [ ] Create Next.js application
- [ ] Configure TypeScript
- [ ] Confirm local development works
- [ ] Establish web folder structure
- [ ] Add basic placeholder home page

---

## Milestone 0.4 — Shared Packages

Create:

- [ ] `packages/types`
- [ ] `packages/nutrition`
- [ ] `packages/utils`

Confirm both applications can import from shared packages.

---

## Milestone 0.5 — Environment Strategy

- [ ] Define environment variable conventions
- [ ] Add example environment files
- [ ] Ensure secrets are ignored by Git
- [ ] Document environment setup

---

# Phase 1 — Mobile Foundation

Goal:

Create the initial Sumi mobile experience without backend functionality.

## Milestone 1.1 — Navigation

Create primary navigation:

- Today
- Plan
- Groceries
- Progress
- Profile

---

## Milestone 1.2 — Design Foundation

Define:

- Typography
- Spacing
- Layout rules
- Buttons
- Cards
- Inputs
- Loading states
- Empty states

---

## Milestone 1.3 — Today Screen

Build static UI for:

- Daily nutrition summary
- Meal cards
- Meal status

Use placeholder data only.

---

## Milestone 1.4 — Supporting Screens

Build static versions of:

- Plan
- Grocery List
- Progress
- Profile

---

# Phase 2 — Supabase Foundation

Goal:

Connect Sumi to persistent backend services.

## Milestone 2.1 — Supabase Setup

- [ ] Create/configure Supabase project
- [ ] Add environment variables
- [ ] Create Supabase client configuration
- [ ] Verify connection

---

## Milestone 2.2 — Authentication

Implement:

- [ ] Sign up
- [ ] Login
- [ ] Logout
- [ ] Session persistence

Google authentication may be added within this phase if appropriate.

---

## Milestone 2.3 — Profiles

- [ ] Create profiles table
- [ ] Add Row Level Security
- [ ] Create profile CRUD functionality

---

# Phase 3 — Onboarding

Goal:

Create the personalized user nutrition profile.

Capture:

- [ ] Goal
- [ ] Age
- [ ] Height
- [ ] Current weight
- [ ] Target weight
- [ ] Activity level
- [ ] Dietary preferences
- [ ] Allergies
- [ ] Food dislikes
- [ ] Meals per day
- [ ] Cooking experience
- [ ] Weekly budget

---

# Phase 4 — Nutrition & Recipes

Goal:

Create the structured food and recipe foundation.

## Planned functionality

- [ ] Ingredients
- [ ] Recipes
- [ ] Recipe ingredients
- [ ] Serving sizes
- [ ] Calories
- [ ] Protein
- [ ] Carbohydrates
- [ ] Fat
- [ ] Meal detail screen

---

# Phase 5 — Meal Planning

Goal:

Turn nutrition targets into daily and weekly meal plans.

Planned functionality:

- [ ] Daily meal plans
- [ ] Weekly meal plans
- [ ] Nutrition totals
- [ ] Meal completion
- [ ] Meal replacement

---

# Phase 6 — Grocery & Budget

Goal:

Connect meal planning with real-world grocery shopping.

Planned functionality:

- [ ] Grocery list generation
- [ ] Grocery checklist
- [ ] Estimated ingredient costs
- [ ] Weekly budget
- [ ] Pantry tracking
- [ ] Ingredients already owned

---

# Phase 7 — Progress

Goal:

Give users simple progress feedback.

Planned functionality:

- [ ] Weight logging
- [ ] Target weight
- [ ] Weight trend
- [ ] Meal adherence
- [ ] Nutrition consistency

---

# Phase 8 — AI Features

AI should only be introduced after structured nutrition and meal planning are reliable.

Potential functionality:

- [ ] Natural-language meal search
- [ ] Meal replacement assistant
- [ ] Pantry meal suggestions
- [ ] Nutrition explanations
- [ ] Conversational meal planning

AI must use structured nutrition data.

---

# Phase 9 — Web Companion

Goal:

Expand Sumi to the web while reusing backend services and appropriate business logic.

Potential functionality:

- [ ] Account management
- [ ] Weekly planning
- [ ] Recipe browsing
- [ ] Progress dashboards
- [ ] Grocery management

---

# Phase 10 — Advanced Features

Potential future capabilities:

- [ ] Barcode scanning
- [ ] Food recognition
- [ ] Grocery retailer pricing
- [ ] Push notifications
- [ ] Apple Health integration
- [ ] Health Connect integration
- [ ] Cooking mode
- [ ] Recipe videos
- [ ] Professional nutrition accounts
- [ ] Condition-specific nutrition support

These features should not be implemented until the MVP is stable.

---

# Current Milestone

**Milestone 0.1 — Repository & Monorepo Foundation**

Current objective:

Establish the project tooling and repository structure.

Do not begin Expo, Supabase, authentication, nutrition calculations, or product feature development until the appropriate milestone is approved.
