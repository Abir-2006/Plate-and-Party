# 📊 Plate & Party: 5-Slide Presentation Guide
### For Software Engineering Course Presentation & Evaluation (Max 5 Slides / 10 Mins)

---

### 📌 Slide 1: Core Problem Statement
- **Headline:** The Urban Cooking & Micro-Event Dilemma
- **The Core Problem:** 
  - Urban households and youth suffer from a severe lack of on-demand home food support: food delivery apps (Zomato/Swiggy) cause health deterioration (excess oil, sodium, preservatives) and heavy spending, while domestic maids enforce rigid monthly contracts, lack reliability, and provide no single-meal flexibility.
  - Furthermore, small house gatherings (8–25 guests) fall into a "dead zone": too small for commercial caterers (who require ₹15k+ minimums), yet overwhelming for hosts who lack chairs, tables, matching cutlery, or party decor.
- **Key Takeaway:** No platform currently bridges single-meal domestic cooking with micro-event rental logistics on a rapid on-demand model.

---

### 📌 Slide 2: Motivation (Why That Problem?)
- **Target Demographic:** Millions of single bachelors, corporate workers, PG students, and working couples living away from family.
- **Economic & Health Imperative:** 
  - Cooking daily takes 2+ hours (time lost).
  - Eating takeout 5+ days a week costs ₹10,000–₹15,000/month and degrades metabolic health.
  - Hiring a full-time cook costs ₹3,500–₹5,000/month upfront whether you eat home or not.
- **The Gap:** A flexible, pay-per-meal model (cook arrives in 35 mins) cuts food expenses by ~45% while preserving home-cooked health standards.

---

### 📌 Slide 3: Approach & The Role of Software Engineering (SE)
- **Role of SE in Plate & Party:**
  1. **Separation of Concerns & Component Modularity:** Decomposed a complex multi-domain system (Chef dispatch, Grocery logistics, Rental inventory, Drink bar) into independent, reusable React components (`ChefBookingFlow`, `EventPlanningFlow`, `CartSummary`).
  2. **Deterministic State-Driven Cost Calculation Engine:** Implemented a single source of truth for pricing calculations, eliminating redundant API round-trips and preventing state desynchronization.
  3. **Multi-Step Wizard Pattern:** Reduced user cognitive overload by splitting chef booking into 4 linear progressive stages with back-and-forth state persistence.
  4. **Dynamic Scaling Model:** Designed algorithmic multipliers for room decoration ($\text{Price} \times \text{Rooms}$) and drink provisioning ($\text{Cost} \times \text{Guests}$).

---

### 📌 Slide 4: Why This Specific Approach? (Technical Justification)
- **Why Client-Side Reactive State over Backend Polling / Server-Side Rendering?**
  - Instantaneous feedback (sub-16ms) as user modifies chair counters, switches ingredient sourcing, or toggles dishes.
  - Zero server overhead for intermediate draft selections.
- **Why Granular Inventory Rental over Bundled Packages?**
  - Bundled packages force users to pay for items they already own (e.g., someone with 4 chairs only needs 2 more).
  - Micro-level increment counters optimize user expenditure and build trust.
- **Why Dual Ingredient Sourcing (Option A vs Option B)?**
  - Empowers budget-conscious students (who have groceries) to pay only for labor, while offering high-convenience professionals a 100% turnkey experience.

---

### 📌 Slide 5: Outcomes, Significant Results & Core Innovation
- **Quantifiable Outcomes:**
  - **45% Cost Reduction:** Complete 4-person meal cooking at home costs ₹349 base fee vs ₹700–₹900 on restaurant delivery apps.
  - **Single Unified Workflow:** User books dinner + rents 6 chairs + sets up balloon decor + books a mocktail maker in < 2 minutes on one checkout screen.
- **Why Different From Competitors & Generic Solutions?**
  - **Vs. Urban Company:** Urban Company focuses on monthly cleaning/salon or catering for 25+ people; Plate & Party focuses on single-meal daily domestic cooking + micro-house events.
  - **Vs. Food Delivery:** Food is cooked live in the customer’s kitchen with transparent ingredients and customizable oil/spice levels.
  - **Not a generic prototype:** Features real-time state tracking, live room multipliers, verified chef rating displays, coupon validation, and instant tax invoice receipt generation.

---

### 👥 Team Credits (Group 29):
- **Ayan Bag** (LIT2025004)
- **Binoy Mondal** (LIT2025032)
- **Abir Das** (LCS2025019)
- **Chirag Trigar** (LIT2025054)
