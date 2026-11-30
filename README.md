# Plate & Party 🍽️🎉
### *Flexible On-Demand Domestic Chefs for Healthy Single-Meal Cooking and Budget-Friendly House Event Services*

A modern, full-stack responsive web application designed for on-demand domestic chef dispatch and budget-friendly house event management. Built as a Software Engineering course capstone project.

---

## 👥 Project Team Members
| Roll Number | Name | Branch / Program |
| :--- | :--- | :--- |
| **LIT2025004** | **Ayan Bag** | B.Tech IT |
| **LIT2025032** | **Binoy Mondal** | B.Tech IT |
| **LCS2025019** | **Abir Das** | B.Tech CS |
| **LIT2025054** | **Chirag Trigar** | B.Tech IT |

---

## 🎯 1. Problem Statement
In modern urban living, bachelors, working couples, students, and elderly residents face a daily food dilemma:
1. **Commercial Food Delivery (Zomato/Swiggy):** High reliance leads to obesity, acidity, and fatigue due to palm oil, recycled gravies, and restaurant preservatives, accompanied by 30-40% markups, surge fees, and single-use plastic waste.
2. **Traditional Maid Agencies:** Require rigid monthly contracts (₹3,000–₹6,000/month), fixed time commitments, frequent unscheduled leaves, and minimal culinary variety.
3. **Small House Gatherings (8–25 people):** Commercial catering companies enforce exorbitant minimum order requirements (often ₹15,000+). Meanwhile, normal rental apartments lack essential hosting infrastructure (extra chairs, buffet tables, matching cutlery, themed decor, or non-alcoholic cocktail stations).

---

## 💡 2. Solution & Core Innovations
**Plate & Party** introduces the **"Rapido/Uber model for domestic culinary assistance & micro-party events"**:
- **On-Demand Dispatch:** Book a certified, police-verified domestic cook who arrives in 30–45 minutes.
- **Flexible Ingredient Sourcing:**
  - *Option A (Budget):* Customer provides pantry groceries (₹0 extra fee, chef guides proportions).
  - *Option B (Hassle-Free):* Chef brings sanitized farm-fresh ingredients and specialized utensils (+₹349).
- **Customized Menu Builder:** Interactive checklist across Veg, Non-Veg, and Continental dishes with transparent per-person pricing, prep times, and dietary tags.
- **Vetted Chef Profiling:** 1-to-5 star ratings, customer reviews, culinary specialties, and ETA.
- **Integrated House Event Management:** Rent chairs, folding buffet tables, ceramic cutlery kits, choose room-multiplied decoration styles, and hire a dedicated mocktail artisan on a single invoice.
- **Dynamic Deterministic Cart:** Instant price calculation with zero page reloads, promo codes, tax breakdown, and printable invoice generator.

---

## 🛠️ 3. Technology Stack & Software Engineering Architecture
- **Frontend Framework:** React 18 with Vite 5 (Ultra-fast HMR and optimized production bundling)
- **Styling & UI:** Tailwind CSS (Appetizing warm saffron & slate palette, fully mobile responsive)
- **Icons & Visuals:** Lucide React (featherweight SVG icons)
- **State Management:** Reactive Component-driven State Architecture with bi-directional props flow
- **Celebration Feedback:** Canvas Confetti engine for confirmed reservations

```
plate-and-party/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Sticky nav with dynamic cart badge & mobile drawer
│   │   ├── Hero.jsx                 # High-converting landing banner with primary CTAs
│   │   ├── ChefBookingFlow.jsx      # 4-step wizard (Time -> Sourcing -> Menu -> Chef)
│   │   ├── EventPlanningFlow.jsx    # Add-ons (Rentals -> Decor multiplier -> Drinks)
│   │   ├── CartSummary.jsx          # Live pricing engine, coupons, breakdown
│   │   ├── BookingConfirmationModal.jsx # Invoice generator & dispatch tracker
│   │   ├── SEProjectModal.jsx       # Course specs, architecture, & SRS viewer
│   │   └── WhyChooseUs.jsx          # Matrix vs Delivery Apps vs Maid Agencies
│   ├── data/
│   │   └── mockData.js              # Menus, Chefs, Rental catalog, Themes, Mocktails
│   ├── App.jsx                      # Root application & state orchestrator
│   ├── index.css                    # Tailwind directives & smooth animations
│   └── main.jsx                     # React DOM entrypoint
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 4. How to Run Locally

### Prerequisites:
- Node.js (v18 or higher recommended)
- npm or yarn

### Steps:
1. Clone the repository or navigate to the project directory:
   ```bash
   cd "d:/SE Project"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

To generate an optimized production build:
```bash
npm run build
npm run preview
```

---

## 📄 5. Course Submission Documents Included
- `SRS.md`: Complete Software Requirements Specification covering Functional and Non-Functional Requirements.
- `PRESENTATION_OUTLINE.md`: 5-Slide presentation deck structure tailored directly to the evaluation rubric (Problem, Motivation, Approach, Outcomes, Innovation).
