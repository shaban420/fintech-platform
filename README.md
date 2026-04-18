# 💎 Dynamic Financial Product Discovery Platform

---

[🚀 Live Demo](#) • [⚙️ Installation](#️-installation) • [🧠 Financial Logic](#-financial-logic)

</div>

---

## 📌 Project Overview

The **Dynamic Financial Product Discovery Platform** is a professional-grade React application that simulates how real users explore and invest in financial products. Unlike generic e-commerce clones, this platform is built around genuine financial reasoning — risk assessment, return projections, portfolio management, and personalized recommendations.

### What This Platform Does

- 🔍 **Discover** financial products across 4 categories: Savings, Investment, Insurance, and Crypto
- 🎯 **Filter** products using 6 simultaneous filters with AND logic
- 👤 **Profile** yourself with risk tolerance, investment horizon, budget, and goals
- 🤖 **Get Recommendations** dynamically generated based on your financial profile
- 📊 **Build a Portfolio** with real weighted return and risk distribution calculations
- 🧮 **Project Returns** using compound interest formula: A = P × (1 + r/100)^t

---

## 🎬 Design Theme

The UI follows a **Hollywood Cinematic** design language:

- 🖤 Deep black backgrounds with rich dark layers
- 🥇 Gold / warm amber accents for highlights
- ⚪ Bright white typography for contrast
- 🔴 Subtle red tones for warnings and danger states
- ✨ Smooth 250–500ms transitions throughout
- 🌟 Spotlight-style hero sections and card glows

---

## 🚀 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 (Vite) | Frontend framework |
| React Router DOM v6 | Multi-page navigation |
| Context API | Global state management |
| Plain CSS | All styling (no UI libraries) |
| Fake Store API | External data source |
| localStorage | Profile persistence |

> ⛔ **No UI libraries used** — Bootstrap, Tailwind, Material UI, Chakra UI are all prohibited and not used anywhere in this project.

---

## 📁 Folder Structure

```
fintech-platform/
├── public/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── Navbar.jsx           # Navigation with portfolio count badge
│   │   ├── ProductCard.jsx      # Card with hover overlay animation
│   │   ├── FilterPanel.jsx      # All 6 filters with AND logic
│   │   ├── RiskBadge.jsx        # Color-coded risk indicator
│   │   ├── ProfileForm.jsx      # Controlled form with validation
│   │   ├── PortfolioItem.jsx    # Single portfolio entry with editable amount
│   │   ├── PortfolioSummary.jsx # Stats with risk distribution bars
│   │   ├── ErrorBoundary.jsx    # Catches runtime JS errors
│   │   ├── ErrorBanner.jsx      # Dismissible warning banner
│   │   ├── LoadingSpinner.jsx   # Loading state indicator
│   │   └── EmptyState.jsx       # Empty result states
│   │
│   ├── contexts/                # Global state
│   │   ├── PortfolioContext.jsx  # Portfolio state + calculations
│   │   └── UserProfileContext.jsx # Profile state + recommendations
│   │
│   ├── pages/                   # Full page components
│   │   ├── HomePage.jsx         # Landing page with featured products
│   │   ├── ProductsPage.jsx     # Product listing with filters
│   │   ├── ProductDetailPage.jsx # Dynamic route /product/:id
│   │   ├── ProfilePage.jsx      # Financial profile form
│   │   ├── RecommendationsPage.jsx # Personalized recommendations
│   │   └── PortfolioPage.jsx    # Portfolio management
│   │
│   ├── utils/                   # Business logic and helpers
│   │   ├── financialData.js     # Sample product data model
│   │   ├── transformData.js     # API fetch + transformation
│   │   ├── filterProducts.js    # Multi-criteria AND filter logic
│   │   ├── generateInsights.js  # Dynamic decision insight generator
│   │   ├── portfolioCalculations.js # Weighted return + risk distribution
│   │   ├── recommendations.js   # Recommendation engine algorithm
│   │   └── apiHelper.js         # Centralized API error handling
│   │
│   ├── styles/                  # CSS files
│   │   ├── components.css       # Component-level styles
│   │   └── pages.css            # Page-level styles + responsive
│   │
│   ├── App.jsx                  # Router + layout
│   └── main.jsx                 # App entry point + providers
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/fintech-platform.git

# 2. Navigate into the project folder
cd fintech-platform

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
# http://localhost:5173
```

---

## 🗺️ Application Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with hero, featured products, category nav |
| `/products` | Products | Full product listing with 6 filters |
| `/product/:id` | Detail | Dynamic product detail page |
| `/profile` | Profile | Financial profile form |
| `/recommendations` | Recommendations | Personalized product matches |
| `/portfolio` | Portfolio | Portfolio manager with calculations |
| `*` | 404 | Not found page |

---

## 🧠 Financial Logic

### 1. Data Model

Every financial product has these mandatory attributes:

```js
{
  id: "sav-001",
  name: "Premium Savings Account",
  category: "savings",           // savings | investment | insurance | crypto
  expectedReturn: 5.5,           // annual return percentage
  riskLevel: "low",              // low | medium | high
  liquidity: "easy",             // easy | moderate | locked
  timeHorizon: "short",          // short | medium | long
  minInvestment: 10000,          // minimum PKR amount
  description: "..."
}
```

### 2. Risk-Return Mapping (Data Consistency Rule)

| Risk Level | Return Range | Logic |
|------------|-------------|-------|
| Low | 3% – 7% | Capital preservation, predictable returns |
| Medium | 7% – 12% | Balanced growth with moderate volatility |
| High | 12% – 27% | Aggressive growth with high volatility |

> ⚠️ A low-risk product with 25% return would be **invalid**. Data consistency is enforced throughout.

### 3. API Transformation (Deterministic)

Data is fetched from [Fake Store API](https://fakestoreapi.com/products) and transformed:

```
API Category     →  Financial Category  →  Risk Level  →  Return Range
electronics      →  investment          →  medium      →  7–12%
jewelery         →  savings             →  low         →  3–7%
men's clothing   →  insurance           →  low         →  3–7%
women's clothing →  crypto              →  high        →  12–27%
```

The transformation is **deterministic** — same API product always produces the same financial attributes. We use `price % 10` as a seed to ensure consistency without randomness.

### 4. Filter Logic (AND)

All 6 filters work together with AND logic:

```js
// A product passes ONLY if it satisfies ALL active filters
passed =
  (riskFilter.length === 0 || riskFilter.includes(product.riskLevel))     &&
  (product.expectedReturn >= minReturn && product.expectedReturn <= maxReturn) &&
  (categoryFilter.length === 0 || categoryFilter.includes(product.category)) &&
  (liquidity === 'all' || product.liquidity === liquidity)                  &&
  (timeHorizon === 'all' || product.timeHorizon === timeHorizon)            &&
  (product.minInvestment <= maxMinInvestment)
```

### 5. Recommendation Engine

```js
// Step 1: Risk mapping
conservative → ['low']
moderate     → ['low', 'medium']
aggressive   → ['low', 'medium', 'high']

// Step 2: Horizon mapping
short  → ['short']
medium → ['short', 'medium']
long   → ['short', 'medium', 'long']

// Step 3: Liquidity mapping
easy     → ['easy']
moderate → ['easy', 'moderate']
locked   → ['easy', 'moderate', 'locked']

// Step 4: Budget filter
products where minInvestment <= monthlyCapacity

// Step 5: Sort by relevance
conservative → lowest risk first, then highest return
moderate     → best return-to-risk ratio
aggressive   → highest return first
```

### 6. Portfolio Calculations

**Total Invested:**
```
Total = Sum of all allocatedAmounts
```

**Weighted Expected Return:**
```
WeightedReturn = Σ (allocation / total) × product.expectedReturn

Example:
  PKR 50,000 at 5.5% + PKR 50,000 at 22%
  = (0.5 × 5.5) + (0.5 × 22)
  = 2.75 + 11
  = 13.75% weighted return
```

**Risk Distribution:**
```
lowPercent  = (sum of low-risk allocations / total) × 100
medPercent  = (sum of medium-risk allocations / total) × 100
highPercent = (sum of high-risk allocations / total) × 100
```

**Return Projection (Compound Interest):**
```
A = P × (1 + r/100)^t
P = principal amount
r = annual return percentage
t = time in years
```

---

## 🔧 Context API Architecture

### PortfolioContext
Provides globally across all pages:
- `items` — array of portfolio products with allocated amounts
- `addToPortfolio(product)` — adds product with default allocation
- `removeFromPortfolio(id)` — removes by product ID
- `updateAllocation(id, amount)` — updates invested amount
- `isInPortfolio(id)` — returns true/false
- `totalInvested`, `weightedReturn`, `riskDistribution`, `categoryDistribution`

### UserProfileContext
Provides globally across all pages:
- `profile` — current user profile object
- `updateProfile(newProfile)` — saves to state + localStorage
- `clearProfile()` — removes from state + localStorage
- `profileComplete` — boolean, true when all 5 fields are filled
- `getProfileRecommendations(products)` — runs engine with current profile

---

## 🧩 Component Architecture

```
App
├── Navbar (portfolioCount from PortfolioContext)
└── Routes
    ├── HomePage
    │   └── ProductCard × 4 (featured)
    ├── ProductsPage
    │   ├── FilterPanel
    │   └── ProductCard × n (filtered)
    ├── ProductDetailPage
    │   └── RiskBadge
    ├── ProfilePage
    │   └── ProfileForm
    ├── RecommendationsPage
    │   └── ProductCard × n (recommended)
    └── PortfolioPage
        ├── PortfolioItem × n
        └── PortfolioSummary
```

---

## 🎯 Key Features Implemented

- [x] Home page with dynamically selected featured products
- [x] Product listing with 6 simultaneous AND filters
- [x] Dynamic route `/product/:id` with full product detail
- [x] Decision insight generator (dynamic, not hardcoded)
- [x] Compound interest return calculator
- [x] Financial profile form with validation
- [x] Recommendation engine (no hardcoded product IDs)
- [x] Portfolio with weighted return and risk distribution
- [x] PortfolioContext and UserProfileContext (Context API)
- [x] localStorage persistence for user profile
- [x] Error boundary for runtime errors
- [x] API fallback to sample data on failure
- [x] Loading states and empty states throughout
- [x] Hover animations on product cards
- [x] Add to portfolio button with state feedback
- [x] Page fade-in transitions
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Cinematic dark theme with CSS variables
---

## 🔄 Git Commit History

| # | Commit Message |
|---|---------------|
| 1 | Initial commit: project setup with Vite and React |
| 2 | Add react-router-dom dependency for multi-page navigation |
| 3 | Add cinematic theme: CSS variables, dark palette, gold accents |
| 4 | Add financial product data model with risk-return consistency rules |
| 5 | Add Fake Store API fetch and deterministic financial data transformation |
| 6 | Add utility functions: filter logic, insights generator, portfolio calculations, recommendation engine |
| 7 | Add reusable components: Navbar with portfolio badge, RiskBadge, ProductCard with hover overlay |
| 8 | Add FilterPanel with AND logic, PortfolioItem, PortfolioSummary with risk distribution bars |
| 9 | Add ErrorBoundary, ErrorBanner, LoadingSpinner and EmptyState components |
| 10 | Add PortfolioContext and UserProfileContext for global state management |
| 11 | Add HomePage with dynamic featured products and ProductsPage with 6-filter system |
| 12 | Add ProductDetailPage with return calculator and ProfilePage with validation |
| 13 | Add RecommendationsPage with dynamic engine and PortfolioPage with weighted return calculation |
| 14 | Wire all routes, connect contexts to pages, add ErrorBoundary to app root |
| 15 | Add responsive design, page transitions, scrollbar styling and focus accessibility |

---

## 👤 Author

| Field | Detail |
|-------|--------|
| Program | BS Financial Technology |
| University | FAST National University, Islamabad |
| Course | Web Programming |
| Name | Muhammad Shaban |

---

## 📄 License

This project was built for academic purposes as part of the BS FinTech Web Programming course at FAST National University.

---

<div align="center">
Built with ❤️ for FAST University BS FinTech Program
</div>