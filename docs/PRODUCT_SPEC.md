# Sumi Product Specification

## Product Goal

Sumi helps users turn nutrition goals into meals they can realistically prepare, eat, and afford.

The primary product question is:

> What should I eat today?

---

# 1. User Onboarding

Users should create a nutrition profile containing:

- Name
- Age
- Height
- Current weight
- Target weight
- Activity level
- Primary goal
- Dietary preferences
- Allergies
- Foods they dislike
- Preferred number of meals per day
- Cooking skill level
- Approximate weekly food budget

Initial supported goals:

- Lose weight
- Gain weight
- Build muscle
- Maintain weight
- Improve general nutrition

---

# 2. Nutrition Profile

Sumi should calculate or store estimated daily nutrition targets.

Initial targets:

- Calories
- Protein
- Carbohydrates
- Fat

Future targets may include:

- Fiber
- Sodium
- Iron
- Potassium
- Calcium
- Added sugar

Users must be able to review and update their goals.

Nutrition targets must be clearly presented as estimates rather than medical prescriptions.

---

# 3. Today Dashboard

The Today screen is the primary daily experience.

It should display:

- Current date
- Daily calorie target
- Calories consumed or completed
- Protein progress
- Carbohydrate progress
- Fat progress
- Planned meals
- Meal completion status

Possible meal statuses:

- Planned
- Completed
- Skipped

Each meal card should show:

- Meal name
- Image
- Calories
- Protein
- Estimated cost
- Meal status

---

# 4. Meal Details

Users should be able to open a planned meal and view:

- Meal image
- Name
- Calories
- Protein
- Carbohydrates
- Fat
- Estimated cost
- Preparation time
- Ingredients
- Ingredient quantities
- Serving size
- Cooking instructions
- Nutrition explanation

---

# 5. Meal Replacement

Users should be able to replace a planned meal.

Replacement suggestions should attempt to remain similar in:

- Calories
- Protein
- Dietary compatibility
- Allergies
- User preferences
- Budget

The user should be able to select a replacement without regenerating the entire day.

---

# 6. Weekly Meal Plan

Users should be able to view meals for an entire week.

The weekly plan should support:

- Breakfast
- Lunch
- Dinner
- Optional snacks

Users should eventually be able to:

- Replace meals
- Move meals
- Regenerate individual meals
- Mark meals complete
- Review estimated weekly nutrition totals

---

# 7. Grocery List

Sumi should generate a grocery list based on the weekly meal plan.

Items should include:

- Ingredient name
- Required quantity
- Estimated cost
- Meals using the ingredient
- Purchase status

Users should be able to:

- Check off purchased items
- Mark ingredients already owned
- Add custom grocery items
- Remove grocery items

---

# 8. Pantry

Users should eventually be able to record ingredients they already own.

Pantry information can be used to:

- Reduce grocery purchases
- Reduce food waste
- Prioritize recipes
- Improve meal recommendations

---

# 9. Budget System

Users should be able to define an approximate weekly food budget.

Sumi should display:

- Weekly budget
- Estimated planned food cost
- Remaining budget
- Whether the current meal plan is within budget

Future meal-generation logic should consider the budget when selecting meals.

---

# 10. Progress Tracking

Initial progress tracking should support:

- Weight entries
- Target weight
- Weight change
- Meal completion
- Nutrition adherence

Future versions may support:

- Body measurements
- Progress photos
- Activity
- Strength progression
- Health platform data

---

# 11. Nutrition Education

Sumi should provide simple educational information for meals and ingredients.

Education should answer questions such as:

- What nutrients does this ingredient provide?
- Why is it included in this meal?
- How does it support the user's goal?

Sumi should avoid labeling foods as universally good or bad.

---

# 12. MVP Screens

Initial application screens:

1. Authentication
2. Onboarding
3. Today
4. Meal Details
5. Weekly Plan
6. Grocery List
7. Progress
8. Profile / Settings

Recommended mobile navigation:

- Today
- Plan
- Groceries
- Progress
- Profile

---

# 13. AI Features

AI is not required for the initial functional MVP.

Future AI capabilities may include:

- Natural-language meal search
- Meal substitutions
- Pantry-based recommendations
- Nutrition explanations
- Meal-planning conversations

Example:

> I have 600 calories remaining and need around 40 grams of protein. What can I eat?

AI recommendations must use structured nutrition data.

AI must not invent nutrition values and present them as verified values.

---

# 14. Future Integrations

Possible future integrations include:

- USDA FoodData Central
- Barcode databases
- Grocery pricing providers
- Apple Health
- Health Connect
- Camera-based food recognition
- Push notifications
- Recipe videos
- Professional nutrition accounts

These are not part of the initial MVP unless added to the roadmap.

---

# 15. Product Safety

Sumi must not:

- Diagnose health conditions
- Treat diseases
- Claim to replace healthcare professionals
- Recommend unsafe dieting practices
- Promote extreme calorie restriction
- Present unverified AI nutrition information as factual

Medical nutrition functionality requires a separate future product phase.

---

# 16. MVP Success Criteria

The Sumi MVP is successful when a new user can:

1. Create an account.
2. Complete onboarding.
3. Set a nutrition goal.
4. View estimated calorie and macro targets.
5. View planned daily meals.
6. Open a meal recipe.
7. Replace a meal.
8. View a weekly plan.
9. Generate a grocery list.
10. View estimated food cost.
11. Record their weight.
12. Review basic progress.

Advanced functionality should not block completion of these core capabilities.
