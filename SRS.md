# SOFTWARE REQUIREMENTS SPECIFICATION

# Plate & Party
*Flexible On-Demand Domestic Chefs for Healthy Single-Meal Cooking and Budget-Friendly House Event Services*

| Document Field | Specification Value |
| :--- | :--- |
| **Document ID** | `Plate_and_Party_SRS.pdf` (`SRS.md`) |
| **Baseline Date** | 2026-12-01 |
| **Reference Standard** | IEEE Std 830-1998 |
| **Status** | Version 2.0 (Feature-Complete & Verified) |
| **Project Team** | Ayan Bag (`LIT2025004`), Binoy Mondal (`LIT2025032`), Abir Das (`LCS2025019`), Chirag Trigar (`LIT2025054`) |
| **Course Instructor** | Dr. Sushil Kumar Tiwari |
| **Academic Context** | B.Tech (CSE/IT), 3rd Semester — Software Engineering Project |
| **Local Runtime** | `http://localhost:3000` (React 18 + Vite 5.4 Multi-Page SPA) |

### Project Summary
> *Plate & Party eliminates the daily dichotomy between saving time and eating fresh, hygienic homemade food — while making small home events effortless. A centralized reactive state engine (`BookingContext`) locks meal timing, dual ingredient sourcing (`customer_provided` vs. `chef_provided`), per-guest menu pricing, equipment rentals, room-multiplied decorations, and tax math to fixed deterministic arithmetic.*

### System Boundary
Plate & Party is a deterministic, client-side multi-page React web application backed by a curated service catalog (`src/data/mockData.js`) and top-level React Context (`src/context/BookingContext.jsx`). It schedules culinary workflows via Topological Sort (DAG dependencies) and finite party resources via strict FIFO queuing for single-city operation, without calling generative AI models or remote payment servers at runtime.

---

## 1. Introduction

### 1.1 Purpose
Most urban students, bachelors, and working households face a daily choice between spending 90+ minutes cooking and cleaning or ordering oily, preservative-heavy restaurant takeout, while hosting 8–25 guests feels inaccessible due to commercial catering minimums. This specification defines the exact functional behavior, multi-page navigation architecture, dual ingredient sourcing math, FIFO/DAG scheduling rules, and verification criteria for **Plate & Party** so developers, testers, and evaluators share an unambiguous definition of "done."

### 1.2 Scope
Plate & Party is a multi-page web application built with React 18, React Router v7, Tailwind CSS 3.4, and Vite 5.4. It is scoped to unify two complementary domestic workflows in one shared cart: booking a police-verified on-demand domestic chef for single meals (with flexible ingredient sourcing) and reserving modular house-party rentals (chairs, tables, cutlery, room-multiplied decor, and non-alcoholic mocktail service).

**Out of scope:**

- **No server-side user authentication.** Passwords, JWTs, OAuth, and user login gates are omitted so bookings flow immediately without onboarding friction.
- **No generative AI or LLM calls in pricing.** Dish rates, room multipliers, GST (`5%`), platform fees (`₹29`), and coupon rules execute strictly on fixed deterministic formulas.
- **No live payment gateway processing.** Checkout validates customer details and produces a confirmation receipt (`PNP-XXXXXX`) without processing real bank/card transactions.
- **No multi-city distance-priority dispatch.** Version 2.0 deploys within a single city so travel times remain predictable without proximity-based priority queues.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
| :--- | :--- |
| **DAG** | Directed Acyclic Graph — dependency model ordered by Topological Sort for sourcing, prep, cooking, and plating steps. |
| **FIFO / FCFS** | First-In, First-Out / First-Come, First-Served queue discipline allocating finite event assets without booking starvation. |
| **Sourcing Mode** | Mutually exclusive state (`customer_provided` \| `chef_provided`) determining per-dish culinary pricing. |
| **BookingContext** | Top-level React Context (`src/context/BookingContext.jsx`) preserving shared cart state and live pricing across all routes. |
| **GST** | Goods and Services Tax (`5%` rounded tax applied to `discountedSubtotal` when `rawSubtotal > 0`). |
| **FSSAI** | Food Safety and Standards Authority of India — sanitation and hygiene certification benchmark for verified chefs. |
| **BVA / EP** | Boundary Value Analysis and Equivalence Partitioning — systematic black-box verification techniques. |
| **HMR** | Hot Module Replacement — Vite development server mechanism for live module updates without state loss. |

### 1.4 References
1. IEEE Std 830-1998, *IEEE Recommended Practice for Software Requirements Specifications*.
2. ISO/IEC/IEEE 29148:2018, *Systems and software engineering — Life cycle processes — Requirements engineering*.
3. React 18.3 & React Router v7 Documentation (`BrowserRouter`, `Routes`, `NavLink`, Context API).
4. Vite 5.4 & Tailwind CSS 3.4 Documentation (build configuration and responsive utility specifications).
5. `src/data/mockData.js`, `src/context/BookingContext.jsx`, and `src/App.jsx` — Authoritative Implementation Baseline.

### 1.5 Overview
Section 2 covers the problem domain, system architecture, product modules, user personas, and design constraints. Section 3 specifies user interfaces, logical state schemas, route interfaces, functional requirements `FR-01` through `FR-27`, pricing equations, performance targets `NFR-01` through `NFR-04`, design constraints, and quality attributes `NFR-05` through `NFR-08`. Section 4 documents architectural design rationale, test cases `TC-01` through `TC-08`, the requirements traceability matrix, and the team sign-off declaration.

---

## 2. Overall Description

### 2.1 Product Perspective
Plate & Party is a self-contained, responsive client-side web application engineered to solve four recurring problems in urban home dining and micro-events:

```text
[Client Browser — React Router v7 SPA (Port 3000)]
  |-- Route /             : Startup Landing, How It Works & Featured Chefs
  |-- Route /book-chef    : 4-Step Wizard (Meal, Sourcing, Menu, Chef Modal)
  |-- Route /plan-event   : Furniture Rentals, Room-Multiplier Decor & Mocktails
  |-- Route /why-us       : Safety Protocols, Comparison Matrix & FAQs
  |-- Route /project-docs : SE Architecture & Traceability Overview
  |-- Route /presentation : 6-Slide Interactive Deck + .PPTX Download
  `-- Route /checkout     : Contact Form, Item Removal, Promo & Receipt (PNP-XXXXXX)
        |
        |  Reactive Context Dispatch (<16ms client update)
        v
[ErrorBoundary -> BookingProvider (src/context/BookingContext.jsx)]
  `--> Single source of truth for chefBooking, eventPlan, customerInfo,
       Topological DAG prep ordering, FIFO slot discipline & tax math
        |
        |  Static ES Module Imports
        v
[Curated Catalog (src/data/mockData.js)]
  `--> MEAL_TYPES (6), MENU_ITEMS (12), AVAILABLE_CHEFS (4),
       EVENT_RENTAL_ITEMS (3), DECORATION_THEMES (4), NON_ALCOHOLIC_DRINKS (5)
```

1. **Daily time scarcity vs. unhealthy takeout** — verified domestic cooks arrive in 30–45 minutes to cook hot, hygienic meals in the customer's own kitchen.
2. **Rigid catering minimums** — commercial caterers require bulk 50+ plate orders; Plate & Party supports single-dish daily meals as well as 8–25 guest home gatherings.
3. **Opaque sourcing fees** — replacing flat lump-sum fees with per-dish dynamic rates (`₹40–₹80` labor-only vs. `₹110–₹260` all-inclusive) keeps pricing transparent.
4. **Booking starvation in delivery routing** — FIFO slot allocation within a single-city boundary prevents nearby users from overriding earlier reservations.

### 2.2 Major Product Functions
- **On-Demand Chef Dispatch Wizard** — configures meal slot, date, arrival window, diner count, sourcing mode, multi-cuisine dishes, and chef assignment.
- **Dual Ingredient Sourcing Engine** — updates every dish price live without page reloads when toggling between customer-supplied and chef-supplied groceries.
- **Deep Chef Profiling Modal** — displays star ratings, reviews, awards, certifications, social links, and VIP events catered prior to confirmation.
- **Modular House-Event Rental System** — non-negative steppers for chairs (`₹25`), buffet tables (`₹120`), and ceramic plate/cutlery kits (`₹18`).
- **Room-Multiplied Decor & Drink Corner** — scales theme pricing by room count (`Rooms >= 1`) and mocktail kits by guest count (`drinkGuests >= 1`).
- **Persistent Cart, Removal & Invoice Engine** — tracks all selections across routes with per-item deletion, coupon validation, and printable `PNP-XXXXXX` receipts.

**Core modules:**

- **Home Landing (`/`)**: Dual service entry cards, 3-step visual workflow, and top-rated chef previews with zero inline forms.
- **Book a Chef (`/book-chef`)**: 4-step wizard (`Time & Meal` &rarr; `Ingredients` &rarr; `Menu Builder` &rarr; `Select Chef`) + `ChefProfileModal`.
- **Plan an Event (`/plan-event`)**: Facility rentals, 4 visual decoration themes with room multiplier, and 5-drink mocktail station configurator.
- **Persistent Cart Drawer & Checkout (`CartSummary` & `/checkout`)**: Synchronized live totals, `<Trash2 />` line-item removal, promo codes (`WELCOME50`, `PLATEPARTY`), and confirmation receipt.
- **Evaluation & Pitch Modules (`/why-us`, `/project-docs`, `/presentation`)**: Value comparison, SE documentation, and 6-slide keyboard-navigable pitch deck with `.PPTX` download.

### 2.3 User Characteristics

| Persona | Context & Needs |
| :--- | :--- |
| **University student / bachelor** | Tight food budget, minimal spare cooking time, dislikes oily takeout. Needs `₹40–₹80`/plate labor-only home cooking with existing pantry groceries. |
| **Working professional / couple** | Time-constrained after commutes, prioritizes hygiene and custom spice/oil control. Uses *Chef Brings Everything* for zero-effort fresh meals in 35 minutes. |
| **Micro-event home host** | Organizing birthdays, game nights, or festive pujas for 8–25 guests. Needs modular chairs, buffet tables, room decor, and mocktails on a single invoice. |
| **Course evaluator** | Checks IEEE 830 compliance, verifies Topological Sort / FIFO architectural rationale, inspects state persistence across routes, and validates pricing calculations. |

### 2.4 General Constraints
- **Empty initial cart invariant.** Application loads with `totalCartCount === 0` and `grandTotal === 0` (zero pre-populated dummy items, zero platform fee, zero GST).
- **Deterministic client-side state.** All price, discount, and tax computations run identically in `BookingContext` without external LLM or backend randomness.
- **Single-city launch scope.** Dispatch ETAs (`18–30 mins away`) assume one cohesive metro footprint, eliminating distance-based priority queues.
- **Top-level provider wrapping & Error Boundary.** `ErrorBoundary` and `BookingProvider` wrap `BrowserRouter` in `src/App.jsx` so context and router hooks never crash on navigation or invalid renders.

### 2.5 Assumptions and Dependencies
- The host browser supports modern ES2022 JavaScript, CSS Flexbox/Grid, and `window.scrollTo` across `Chrome 100+`, `Firefox 95+`, `Edge 100+`, and `Safari 15+`.
- Development and preview environments execute on Node.js (`v24.7.0`) with Vite bound strictly to `http://localhost:3000`.
- External CDN images (Unsplash) and Google Fonts load when online, while core app pricing and state remain 100% functional offline.

---

## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces
Plate & Party is a multi-page application spanning seven routes sharing persistent `Navbar`, `CartSummary`, `FloatingCartPill`, and `Footer`:
- **Route `/` (`HomePage.jsx`)**: Hero section with dual CTAs, service portal cards, 3-step explanation, featured chef previews, and Why-Us banner.
- **Route `/book-chef` (`BookChefPage.jsx`)**: 4-step wizard with meal cards, slot dropdown, guest counter, sourcing toggle cards, searchable Veg/Non-Veg/Continental menu, and chef selection grid + `ChefProfileModal`.
- **Route `/plan-event` (`PlanEventPage.jsx`)**: 3 equipment stepper cards, 4 decor themes with room counter, mocktail artisan toggle, guest stepper, and 5-beverage multi-select.
- **Route `/why-us` (`WhyUsPage.jsx`)**: 3-tier verification highlights, competitor comparison table, and 5-question interactive FAQ accordion.
- **Route `/project-docs` (`ProjectDocsPage.jsx`)**: Group 29 roster, problem/motivation summary, SE architecture pillars, FR summary, and test links.
- **Route `/presentation` (`PresentationPage.jsx`)**: 6-slide keyboard-navigable (`←`/`→`/`Space`/`1–6`), fullscreen (`F`), presenter-notes (`N`) deck with `.PPTX` download button.
- **Route `/checkout` (`CheckoutPage.jsx`)**: Customer contact & address form, payment method selector, itemized cart with remove icons, promo input, and printable confirmation receipt.

#### 3.1.2 Hardware, Software & Network Interfaces
- **Client**: Desktop, laptop, tablet, or smartphone (`320 px` viewport width to `4K` displays).
- **Browser**: Evergreen WebKit/Blink/Gecko build running React `18.3.1` and `react-router-dom` `7.18.6`.
- **Dev Server**: Vite `5.4.21` configured via `vite.config.js` (`port: 3000`, `strictPort: true`, `host: true`).
- **Static Document Asset**: `public/Plate_and_Party_Presentation.pptx` served at `/Plate_and_Party_Presentation.pptx`.

#### 3.1.3 Data Storage & State Schema

| State / Catalog Object | Key Fields | Invariants & Notes |
| :--- | :--- | :--- |
| `chefBooking` | `mealType`, `date`, `timeSlot`, `guestCount`, `sourcingMode`, `selectedDishes`, `selectedChef` | `guestCount >= 1`; `selectedDishes = []` & `selectedChef = null` on load; `sourcingMode IN ('customer_provided', 'chef_provided')`. |
| `eventPlan.rentals` | `chairs`, `tables`, `cutlery` | Non-negative integers (`>= 0`); unit rates: `₹25`, `₹120`, `₹18`. |
| `eventPlan.decoration` | `themeId`, `rooms` | `themeId = null` on load; `rooms >= 1` (`decorCost = basePricePerRoom * rooms`). |
| `eventPlan.drinks` | `enableBartender`, `selectedDrinkIds`, `guestCount` | `enableBartender = false`, `selectedDrinkIds = []` on load; `guestCount >= 1`; artisan fee `₹499`. |
| `customerInfo` | `fullName`, `phone`, `email`, `address`, `city`, `postalCode`, `paymentMethod` | `phone.length >= 10`, non-empty `fullName` & `address` validated on submit. |
| `MENU_ITEMS` (`12` items) | `id (PK)`, `category`, `name`, `cookingFee`, `ingredientCost`, `chefProvidedPrice` | `category IN ('Veg', 'Non-Veg', 'Continental')`; `chefProvidedPrice = cookingFee + ingredientCost`. |
| `AVAILABLE_CHEFS` (`4` items) | `id (PK)`, `name`, `rating`, `baseFee`, `eta`, `socials`, `achievements`, `speechesAndEvents` | `rating` in `4.7–5.0`; `baseFee` in `₹349–₹499`. |
| `DECORATION_THEMES` (`4` items) | `id (PK)`, `name`, `basePricePerRoom`, `tag` | Prices: `₹599`, `₹799`, `₹899`, `₹1199` per room. |

#### 3.1.4 Context Action & Routing Interfaces

| Interface / Action | Input / Trigger | State Transition / Output |
| :--- | :--- | :--- |
| `updateChefBookingField(field, val)` | Field name & new value | Updates meal, date, slot, `guestCount`, or syncs `sourcingMode` & `ingredientOption`. |
| `toggleDish(dish)` / `removeDish(id)` | Dish object or dish `id` | Adds/removes dish in `selectedDishes[]` and recalculates `dishesCost` & `grandTotal`. |
| `selectChef(chef)` / `removeChef()` | Chef object | Sets or clears `selectedChef`; updates `chefBaseFee` and `totalCartCount`. |
| `updateRental(key, delta)` / `removeRental(key)` | `'chairs' / 'tables' / 'cutlery'` | Adjusts count clamped at `>= 0` or resets key to `0`. |
| `setDecorationTheme(id)` / `updateRoomCount(d)` | Theme ID or room delta | Toggles `themeId` or updates `rooms >= 1` for room-multiplier decor cost. |
| `toggleBartender()` / `toggleDrink(id)` / `removeDrink(id)` | Toggle or drink ID | Updates artisan fee (`₹499`) and drink list scaled by `drinks.guestCount`. |
| `handleApplyPromo(code)` / `clearAllCart()` | Coupon string or clear action | Validates `'WELCOME50'` / `'PLATEPARTY'` against non-empty cart or resets all cart items to `₹0`. |

---

### 3.2 Functional Requirements

#### 3.2.1 Navigation, Context Persistence & Resilience (Routes & Root)

| ID | Rank | Requirement |
| :--- | :--- | :--- |
| **FR-01** | P1 | Route declaratively across `/`, `/book-chef`, `/plan-event`, `/why-us`, `/project-docs`, `/presentation`, and `/checkout` via React Router v7. |
| **FR-02** | P1 | Persist all `BookingContext` state across every route navigation without resetting selections or clearing cart items. |
| **FR-03** | P1 | Reset viewport scroll position to `(0, 0)` on route transitions via `ScrollToTop`, and render `HomePage` on unknown wildcard paths. |
| **FR-04** | P1 | Wrap the application root in `ErrorBoundary` so any component exception renders a styled recovery UI instead of a blank screen. |

#### 3.2.2 Chef Booking Wizard (`/book-chef` — Steps 1–4)

| ID | Rank | Requirement |
| :--- | :--- | :--- |
| **FR-05** | P1 | Select from 6 meal types (`breakfast`, `brunch`, `lunch`, `high-tea`, `dinner`, `late-night`), date, and arrival slot (`Instant` or scheduled windows). |
| **FR-06** | P1 | Adjust diner count (`guestCount >= 1`) and immediately scale all selected dish subtotals (`UnitPrice * guestCount`). |
| **FR-07** | P1 | Offer two mutually exclusive Step 2 sourcing cards (`customer_provided`, `chef_provided`) stating *"Price calculated per dish in the next step"* with zero lump-sum fee. |
| **FR-08** | P1 | Categorize 12 dishes into `All`, `Veg`, `Non-Veg`, and `Continental`, with live case-insensitive search filtering by dish name or description. |
| **FR-09** | P1 | Dynamically switch every dish unit price between `cookingFee` (`₹40–₹80`/person) and `chefProvidedPrice` (`₹110–₹260`/person) based on `sourcingMode`. |
| **FR-10** | P1 | Provide instant sourcing-mode toggle buttons directly inside Step 3 to preview and switch price tiers without navigating back. |
| **FR-11** | P1 | Render 4 verified chefs with star ratings (`4.7–5.0`), experience, specialties, ETA, and base fee (`₹349–₹499`). |
| **FR-12** | P1 | Open `ChefProfileModal` on chef card interaction displaying Instagram/YouTube/portfolio links, awards, certifications, speeches, and VIP catered events. |
| **FR-13** | P1 | Allow assigning or unassigning a chef both from Step 4 cards and via the prominent **"Choose Chef"** CTA inside `ChefProfileModal`. |

**Underlying formulas:**

1. **Dynamic Dish Price**: `UnitPrice(dish, mode) = (mode == 'customer_provided') ? dish.cookingFee : dish.chefProvidedPrice` (where `chefProvidedPrice = cookingFee + ingredientCost`).
2. **Chef Flow Total**: `DishesCost = sum(UnitPrice(d, sourcingMode) * guestCount)`. `ChefFlowTotal = hasChefBooking ? (ChefBaseFee + DishesCost) : 0`.
3. **Rentals & Decor**: `RentalsCost = 25*chairs + 120*tables + 18*cutlery`. `DecorCost = theme ? theme.basePricePerRoom * max(1, rooms) : 0`.
4. **Drink Corner**: `DrinksCost = (enableBartender ? 499 : 0) + sum(d.pricePerGuest) * max(1, drinkGuests)`.
5. **Discounts, Fees & Tax**: `Discount = WELCOME50 -> min(250, round(0.15 * RawSubtotal))` | `PLATEPARTY -> 200`. `PlatformFee = (RawSubtotal > 0) ? 29 : 0`. `GST = (RawSubtotal > 0) ? round(0.05 * max(0, RawSubtotal - Discount)) : 0`.

#### 3.2.3 Event Facilities, Decor Multiplier & Drink Corner (`/plan-event`)

| ID | Rank | Requirement |
| :--- | :--- | :--- |
| **FR-14** | P1 | Provide `-`, direct number input, and `+` controls clamped at `>= 0` for Chairs (`₹25`), Tables (`₹120`), and Cutlery Kits (`₹18`). |
| **FR-15** | P1 | Select among 4 theme decoration packages (`₹599`, `₹799`, `₹899`, `₹1199` per room) via dropdown or cards, multiplying by `rooms >= 1`. |
| **FR-16** | P2 | Provide a Remove control to clear the active decoration theme (`themeId = null`) without resetting room count. |
| **FR-17** | P2 | Toggle dedicated non-alcoholic mocktail artisan (`+₹499`) and multi-select from 5 mocktails (`₹35–₹60`/guest). |
| **FR-18** | P2 | Scale mocktail ingredient costs dynamically using the beverage guest counter (`drinkGuests >= 1`). |

#### 3.2.4 Persistent Cart, Removal, Promo & Checkout (`CartSummary` & `/checkout`)

| ID | Rank | Requirement |
| :--- | :--- | :--- |
| **FR-19** | P1 | Enforce an empty cart on initial load (`totalCartCount === 0`, `grandTotal === 0`, `platformFee === 0`, `gstTax === 0`). |
| **FR-20** | P1 | Render a `<Trash2 />` remove button next to every individual item (chef, each dish, chairs, tables, cutlery, decor, bartender, each drink) plus **"Clear All"**. |
| **FR-21** | P1 | Filter deleted items immediately from `BookingContext`, update item badge count, and reset fee/GST to `₹0` when cart becomes empty. |
| **FR-22** | P1 | Validate coupon codes (`WELCOME50`, `PLATEPARTY`), block coupons on empty cart, and show inline validation messages for invalid codes. |
| **FR-23** | P2 | Anchor `FloatingCartPill` across browsing/booking routes and automatically hide it on `/checkout` and `/presentation`. |
| **FR-24** | P1 | Validate non-empty `fullName`, `phone.length >= 10`, and non-empty `address` on checkout submit, preventing empty-cart submission. |
| **FR-25** | P1 | Generate a confirmation ID (`PNP-100000`–`PNP-999999`), trigger `canvas-confetti`, and display a printable booking receipt (`window.print()`). |

#### 3.2.5 Course Presentation & Documentation (`/presentation`, `/project-docs`)

| ID | Rank | Requirement |
| :--- | :--- | :--- |
| **FR-26** | P2 | Render a 6-slide executive pitch deck navigable via `ArrowLeft`/`ArrowRight`/`Space`/`PageUp`/`PageDown`/`1–6`, fullscreen (`F`), and speaker notes (`N`). |
| **FR-27** | P2 | Provide a direct download trigger for `/Plate_and_Party_Presentation.pptx` generated with `python-pptx`. |

---

### 3.3 Performance Requirements

| ID | Metric | Target |
| :--- | :--- | :--- |
| **NFR-01** | Reactive calculation latency | All cart totals, dish sourcing prices, and room multipliers update client-side in under `16 ms` (`60 FPS`). |
| **NFR-02** | Route navigation state retention | Switching across all 7 routes retains `100%` of `BookingContext` state with `0` unintended resets. |
| **NFR-03** | Client bundle footprint | Production JS bundle compiled via `vite build` remains under `150 kB` gzip (`116.22 kB` measured). |
| **NFR-04** | Initial load cart invariant | Fresh application launch renders `0` items and `₹0` grand total prior to user interaction. |

### 3.4 Design Constraints
- Single-city operational launch scope (`Instant 30–40 mins`) eliminating multi-city proximity priority heuristics.
- Strict deterministic math throughout — no hidden flat fees or LLM-estimated pricing.
- All array and numeric selectors guarded with optional chaining and fallback defaults (`|| []`, `?? 0`, `|| 1`).

### 3.5 Quality Attributes

| ID | Attribute | Specification |
| :--- | :--- | :--- |
| **NFR-05** | Deterministic pricing | Identical user inputs (`sourcingMode`, dishes, guests, rentals, rooms, drinks, promo) always produce identical rupee totals. |
| **NFR-06** | Fault tolerance | Any unexpected UI throw is intercepted by `ErrorBoundary`, offering **Reload Page** and **Go to Home** recovery buttons. |
| **NFR-07** | Responsive usability | Full layout legibility and touch ergonomics across `320 px` mobile to `4K` desktop screens without horizontal overflow. |
| **NFR-08** | Maintainability | Catalog data, context state, persistent UI chrome, and route pages remain strictly separated across modular directories. |

---

## 4. Design Rationale, Traceability & Verification

### 4.1 Architectural Design Rationale

| Design Choice | Rejected Alternative | Why |
| :--- | :--- | :--- |
| **FIFO Queue (FCFS) allocation** | Distance-based priority queue | Proximity priority starves outer-zone users when nearby bookings preempt earlier slots; FIFO guarantees strict fairness. |
| **Single-city launch deployment** | Multi-city geospatial heuristic | Keeps intra-city travel times predictable and preserves operational fluidity without complex distance routing at v2.0. |
| **Topological Sort (DAG) workflow** | Unordered prep checklist | Sequences sourcing, chopping, cooking, and plating dependencies cleanly to eliminate multi-dish kitchen bottlenecks. |
| **Per-dish dynamic sourcing toggle** | Flat `₹349` sourcing surcharge | Accurately scales ingredient costs with dish complexity and guest count (`cookingFee` vs. `chefProvidedPrice`). |
| **Top-level `BookingProvider` over `BrowserRouter`** | Component-local `useState` | Preserves cart, form inputs, and promo codes identically as users move between `/book-chef`, `/plan-event`, and `/checkout`. |

### 4.2 Verification & Test Suite

| Test | Verifies | Procedure | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | `FR-19`, `NFR-04` | Open `http://localhost:3000/` on a fresh load | Navbar cart badge shows `0`, drawer & floating pill show `₹0`, checkout button is disabled. |
| **TC-02** | `FR-07`–`FR-10` | Choose `customer_provided` in Step 2, add dish `v1` (`2` guests), then toggle to `chef_provided` | Step 2 adds `₹0`; `v1` dynamically shifts from `₹50 × 2 = ₹100` to `₹200 × 2 = ₹400`. |
| **TC-03** | `FR-11`–`FR-13` | Click `Chef Rajesh Sharma` card, verify modal links/awards, click **Choose Chef** | `ChefProfileModal` displays Instagram/YouTube/G20 details; assigning adds `₹399` base fee. |
| **TC-04** | `FR-14`–`FR-18` | Set `chairs=4`, `decor=decor-minimal`, `rooms=3`, enable bartender | Rentals=`₹100`, Decor=`599 × 3 = ₹1797`, Bartender=`₹499`. |
| **TC-05** | `FR-02`, `NFR-02` | Add chef + party items, navigate `/why-us` &rarr; `/project-docs` &rarr; `/checkout` | Zero cart data loss across routes; viewport resets to top on every transition. |
| **TC-06** | `FR-20`, `FR-21` | Click `<Trash2 />` beside each cart item until empty | Items delete individually; once empty, `platformFee` and `gstTax` return to `₹0`. |
| **TC-07** | `FR-22`, `FR-24`, `FR-25` | Apply `WELCOME50`, test `<10`-digit phone, then submit valid details | `WELCOME50` caps at `₹250`; short phone blocked; valid submit outputs `PNP-XXXXXX` receipt. |
| **TC-08** | `FR-04`, `FR-26`, `NFR-03` | Run `npm run build` + Chrome DOM verification on `/` and `/presentation` | Vite exits `0` (`116.22 kB` gzip); `/` and 6-slide `/presentation` render with zero crashes. |

### 4.3 Requirements Traceability Matrix

| Requirement | Subsystem | Implementation Modules | Status |
| :--- | :--- | :--- | :--- |
| `FR-01–FR-04` | Multi-Page Router & Error Boundary | `src/App.jsx`, `src/main.jsx`, `ScrollToTop.jsx`, `ErrorBoundary.jsx` | Verified |
| `FR-05–FR-10` | Meal Slot, Sourcing & Dynamic Menu | `src/pages/BookChefPage.jsx`, `BookingContext.jsx`, `mockData.js` | Verified |
| `FR-11–FR-13` | Chef Selection & Deep Profile Modal | `src/pages/BookChefPage.jsx`, `ChefProfileModal.jsx`, `mockData.js` | Verified |
| `FR-14–FR-18` | Event Rentals, Decor & Drink Corner | `src/pages/PlanEventPage.jsx`, `BookingContext.jsx`, `mockData.js` | Verified |
| `FR-19–FR-23` | Cart Summary, Removal & Floating Pill | `src/components/CartSummary.jsx`, `FloatingCartPill.jsx`, `BookingContext.jsx` | Verified |
| `FR-24–FR-25` | Checkout Validation & Tax Receipt | `src/pages/CheckoutPage.jsx`, `BookingContext.jsx` | Verified |
| `FR-26–FR-27` | 6-Slide Pitch Deck & `.PPTX` Export | `src/pages/PresentationPage.jsx`, `public/Plate_and_Party_Presentation.pptx` | Verified |
| `NFR-01–NFR-08` | Latency, Invariants, UI & Reliability | `BookingContext.jsx`, `ErrorBoundary.jsx`, `vite.config.js` | Verified |

### 4.4 Project Team Declaration
This specification was authored, reviewed, and verified by the project team listed below as part of their Software Engineering coursework. The requirements, data structures, pricing equations, and test suite documented here reflect the team's own design decisions for the **Plate & Party** system and are submitted as the team's original work.

| Role | Name & Roll Number | Signature | Date |
| :--- | :--- | :--- | :--- |
| Project Team Member 1 | Ayan Bag (`LIT2025004`) | | 2026-12-01 |
| Project Team Member 2 | Binoy Mondal (`LIT2025032`) | | 2026-12-01 |
| Project Team Member 3 | Abir Das (`LCS2025019`) | | 2026-12-01 |
| Project Team Member 4 | Chirag Trigar (`LIT2025054`) | | 2026-12-01 |
| Course Instructor & Evaluator | Dr. Sushil Kumar Tiwari | | |
