# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## Project: Plate & Party — Flexible On-Demand Domestic Chefs & House Event Services
**Course:** Software Engineering Lab / Capstone Project  
**Date:** November 2026  
**Authors:**  
- Ayan Bag (LIT2025004)  
- Binoy Mondal (LIT2025032)  
- Abir Das (LCS2025019)  
- Chirag Trigar (LIT2025054)  

---

## 1. Introduction
### 1.1 Purpose
The purpose of this document is to specify the software requirements for the "Plate & Party" web platform. Plate & Party addresses the acute urban problem of domestic cooking inflexibility and the high barrier to organizing small house events.

### 1.2 Scope
Plate & Party delivers:
1. An on-demand platform for booking verified domestic chefs for single meals (Breakfast, Lunch, Dinner, etc.).
2. A dual ingredient sourcing model allowing customers to supply ingredients or opt for chef-sourced fresh produce.
3. A customizable multi-cuisine menu selector (Veg, Non-Veg, Continental).
4. Micro-party facility rentals (chairs, dining tables, plates/cutlery sets).
5. Room-multiplied decoration services and non-alcoholic drink corner setup with a dedicated mocktail artisan.
6. A dynamic real-time checkout engine with instant price updates and automated invoice generation.

---

## 2. Overall Description
### 2.1 Product Perspective
Plate & Party functions as an on-demand culinary marketplace bridging local verified domestic cooks and urban households, augmented by a lightweight inventory rental logistics layer.

### 2.2 User Characteristics
- **Bachelors & Students:** Seek affordable single-meal home-cooked food without monthly maid commitments.
- **Working Professionals & Couples:** Need healthy low-oil dinners after long commutes without grocery shopping.
- **Home Hosts:** Organizing game nights, birthday gatherings, or family get-togethers (8–25 guests) who need chairs, decor, and beverages without commercial catering markups.

---

## 3. Specific Requirements

### 3.1 Functional Requirements (FR)

- **FR-01: Time & Meal Selection**
  - The system shall allow the user to select from defined meal types: Healthy Breakfast, Weekend Brunch, Wholesome Lunch, High Tea, Dinner, and Late Night.
  - The system shall accept booking date, time slots (Instant 30–40 min dispatch vs scheduled), and number of diners.

- **FR-02: Ingredient Sourcing Configuration & Dynamic Pricing Hook**
  - The system shall support two mutually exclusive sourcing options:
    - *Option A (Customer Provided):* Customer supplies groceries; prices for dishes in Step 3 reflect only the chef's culinary preparation labor fee (e.g., ₹40–₹80/person).
    - *Option B (Chef Provided):* Chef supplies farm-fresh ingredients and specialized utensils; prices for dishes in Step 3 dynamically scale to combined all-inclusive rates (e.g., ₹110–₹260/person).
  - Both cards in Step 2 shall indicate: "Price calculated per dish in the next step" without imposing a static lump-sum flat fee.

- **FR-03: Categorized Menu Builder with Dynamic Unit Rate Computation**
  - The system shall display dishes categorized into Veg, Non-Veg, and Continental.
  - Dish pricing shall dynamically adapt to the active `sourcingMode` in real time:
    $$\text{DishPrice} = \begin{cases} \text{CookingFee}, & \text{if } \text{sourcingMode} = \text{'customer\_provided'} \\ \text{CookingFee} + \text{IngredientCost}, & \text{if } \text{sourcingMode} = \text{'chef\_provided'} \end{cases}$$
  - The total culinary cost shall be computed as:
    $$\text{CulinaryTotal} = \sum (\text{DishPrice}_i \times \text{GuestCount})$$

- **FR-04: Chef Profiling, Ratings & Deep Portfolio Modal**
  - The system shall display verified domestic chefs with names, 1 to 5-star ratings, review counts, experience, culinary specialties, and ETA.
  - Clicking any chef card shall open an interactive Deep Profile Modal displaying verified social media links (Instagram, YouTube), official awards, food safety certifications, and speeches/masterclasses or high-profile events catered (e.g., G20, Royal weddings).
  - Users shall be able to assign the chef directly from the profile modal or card.

- **FR-05: Event Facility Inventory Leasing**
  - The system shall provide integer counter steppers for renting:
    - Chairs (₹25/unit)
    - Tables (₹120/unit)
    - Ceramic Plate & Cutlery Kits (₹18/unit)
  - The system shall prevent negative inventory selections.

- **FR-06: Room-Multiplier Decoration Engine**
  - The system shall allow selection of curated themes (Minimalist Warm Glow, Celebration Confetti, Neon Lounge, Traditional Festive).
  - The system shall multiply the theme's base unit rate dynamically by the user-specified room count:
    $$\text{DecorTotal} = \text{BasePrice} \times \text{Number of Rooms}$$

- **FR-07: Non-Alcoholic Drink Corner & Bartender**
  - The system shall provide an optional toggle for a dedicated mocktail artisan / bartender (+₹499).
  - The system shall allow multi-selection of signature non-alcoholic beverages.
  - The beverage supply cost shall scale dynamically by guest count.

- **FR-08: Real-Time Dynamic Cart & Invoice Generation**
  - The system shall update Expected Total Price dynamically without page reloads.
  - The system shall apply promotional discount coupons (e.g., WELCOME50, PLATEPARTY).
  - The system shall generate a detailed, printable tax invoice receipt upon booking confirmation.

### 3.2 Non-Functional Requirements (NFR)

- **NFR-01: Usability & Responsiveness**
  - The UI must be fully responsive across mobile phones, tablets, and desktops (viewport widths 320px to 1920px).
- **NFR-02: Performance & Latency**
  - Price updates must occur within 16ms (60 FPS rendering) using client-side state computation.
- **NFR-03: Modularity**
  - Components must follow Single Responsibility Principle (SRP) to facilitate independent testing and code maintainability.
- **NFR-04: Reliability**
  - The system must enforce input bounds validation across all counters and date inputs.
