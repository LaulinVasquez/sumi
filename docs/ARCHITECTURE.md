# Sumi Architecture

## Architecture Status

This document contains the current technical direction for Sumi.

Architectural decisions may evolve as the product develops, but significant changes should be documented here.

---

# 1. Application Strategy

Sumi will be mobile-first.

The mobile application is the primary user experience.

A web application will exist as a companion experience and may later support more advanced planning, dashboards, and account management.

---

# 2. Technology Stack

## Mobile

- React Native
- Expo
- TypeScript

## Web

- Next.js
- React
- TypeScript

## Backend

Supabase

Initial Supabase services:

- PostgreSQL
- Authentication
- Row Level Security
- Storage when needed

Future Supabase capabilities may include:

- Edge Functions
- Realtime

These should only be introduced when required.

---

# 3. Repository Structure

Sumi should use a monorepo.

Planned structure:

```text
Sumi/
├── apps/
│   ├── mobile/
│   └── web/
│
├── packages/
│   ├── types/
│   ├── nutrition/
│   └── utils/
│
├── supabase/
│   ├── migrations/
│   ├── seed/
│   └── functions/
│
├── docs/
│   ├── PROJECT.md
│   ├── PRODUCT_SPEC.md
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
│
├── AGENTS.md
├── README.md
└── package.json
```

---

# 4. Shared Packages

## packages/types

Shared TypeScript types and interfaces.

Potential examples:

- UserProfile
- NutritionGoal
- Recipe
- Ingredient
- MealPlan
- PlannedMeal
- GroceryItem
- ProgressEntry

---

## packages/nutrition

Shared nutrition-related business logic.

Possible responsibilities:

- Nutrition target calculations
- Macro calculations
- Meal nutrition totals
- Serving calculations
- Nutrition validation

This package should contain logic rather than UI.

---

## packages/utils

Generic shared utilities used across applications.

Examples may include:

- Date helpers
- Formatting
- Validation helpers
- Shared constants

Avoid placing nutrition-specific logic here.

---

# 5. UI Strategy

Mobile and web should have independent UI implementations.

Do not create a shared component library during the initial project setup.

Shared design tokens may be considered later if a real need emerges.

---

# 6. Data Strategy

Nutrition values should come from structured and traceable data sources.

Potential sources include:

- Internal Sumi recipe data
- USDA FoodData Central
- Other validated nutrition APIs

AI models should not be considered authoritative nutrition databases.

---

# 7. Authentication

Authentication will be handled through Supabase Auth.

Initial authentication may include:

- Email/password
- Google authentication

Additional providers can be added later.

---

# 8. Authorization

User-owned data must be protected with Supabase Row Level Security.

Examples include:

- Profiles
- Meal plans
- Grocery lists
- Pantry data
- Progress records

Users must not be able to access other users' private data.

---

# 9. Initial Data Model

Expected entities include:

- profiles
- nutrition_goals
- recipes
- ingredients
- recipe_ingredients
- meal_plans
- planned_meals
- pantry_items
- grocery_lists
- grocery_list_items
- progress_entries
- meal_logs

This model is conceptual and should not be treated as finalized before the database design milestone.

---

# 10. Environment Variables

Environment-specific values must not be hard-coded.

Expected variables may include:

- Supabase project URL
- Supabase anonymous key
- API URLs
- External service keys

Private keys must never be exposed to client applications.

Supabase service-role credentials must only exist in secure server environments where appropriate.

---

# 11. Business Logic Separation

UI components should primarily handle:

- Rendering
- User interactions
- Presentation state

Business logic should live in:

- Shared packages
- Domain services
- Server-side functions
- Data-access layers

Avoid placing complex nutrition calculations directly inside screen components.

---

# 12. AI Architecture

AI will be added after structured meal planning works.

AI should operate on validated application data.

Example future flow:

User request
→ application retrieves nutrition data
→ application provides structured context to AI
→ AI proposes options
→ application validates results
→ user sees recommendation

AI should not independently invent nutritional facts.

---

# 13. Safety Architecture

Safety rules must exist at the application level, not only inside prompts.

Examples may include:

- Minimum safe calorie constraints
- Validation of nutrition targets
- Clear health disclaimers
- Restrictions around medical claims
- Input validation
- Controlled AI outputs

---

# 14. Architectural Priorities

Sumi should prioritize:

1. Maintainability
2. Type safety
3. Data integrity
4. Security
5. Mobile usability
6. Testability
7. Clear separation of concerns
8. Gradual scalability

Avoid designing for hypothetical scale before real usage requires it.
