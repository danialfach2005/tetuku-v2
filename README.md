# 🛒 Tetuku.id — AI-Powered Affiliate Aggregator

Tetuku.id is a **production-ready**, scalable, and highly optimized affiliate marketplace aggregator. Built with a strict **Clean Architecture** mindset (Hexagonal pattern transition), it leverages the power of Next.js, Supabase, and custom AI engines to maximize click-through rates (CTR) and affiliate commissions.

---

## 🌟 Core Features

- **🧠 AI Profit Maximization Engine**: Automatically ranks and sorts affiliate products based on CTR, Conversion Rates (CVR), estimated commission, and trending popularity.
- **🛡️ Anti-Fraud & Velocity Engine**: Real-time IP-hash tracking and User-Agent analysis to detect bot patterns, prevent spam clicks, and guarantee clean data for merchants.
- **⚡ Edge Redirects**: Uses Next.js Edge Runtime to intercept affiliate clicks, execute fraud checks, log the event, and issue a rapid HTTP 302 redirect—preventing cache issues while minimizing latency.
- **📊 User & Admin Dashboards**: Features beautiful, data-rich dashboards utilizing Framer Motion and Lucide icons to display funnel metrics (traffic, clicks, conversions).
- **🔒 Robust Security**: End-to-end security via Supabase Row Level Security (RLS) policies and strict Zod validation on incoming parameters to prevent Injection/XSS attacks.

## 🧱 Tech Stack (Modern & Premium)

* **Frontend Framework**: [Next.js 14](https://nextjs.org/) (App Router)
* **Language**: TypeScript (Strict Mode)
* **Styling**: TailwindCSS & Framer Motion (Glassmorphism, #2563EB primary theme)
* **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL)
* **Testing (TDD)**: [Vitest](https://vitest.dev/) (Unit), [Playwright](https://playwright.dev/) (E2E)
* **CI/CD**: GitHub Actions

---

## 🏗️ Clean Architecture Structure

The project rigorously enforces Clean Architecture principles, ensuring that business logic is completely decoupled from UI components and database interactions.

```text
tetuku/
├── apps/web/
│   ├── src/
│   │   ├── app/                # Next.js Presentation Layer (Routes & Pages)
│   │   ├── components/         # Reusable React UI Components
│   │   ├── modules/            # Core Domain Logic (Zero framework/DB dependencies)
│   │   │   ├── ai/ranking.ts   # AI Scoring Algorithm
│   │   │   └── tracking/fraud.ts # Anti-fraud detection logic
│   │   ├── repositories/       # Data Access Layer (Supabase Queries)
│   │   ├── services/           # Orchestrators (Combining Repositories & Modules)
│   │   └── lib/                # Shared utilities & Type Definitions
│   └── __tests__/              # Unit test suites
├── supabase/
│   └── schema.sql              # Database DDL & RLS Policies
└── .github/workflows/          # CI/CD Pipelines
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (Strict requirement: DO NOT use Yarn/Pnpm)
- A [Supabase](https://supabase.com/) Project

### 2. Environment Variables
Create a `.env.local` file in the `apps/web/` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://[YOUR_SUPABASE_PROJECT_ID].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
CONVERSION_WEBHOOK_SECRET=your_secure_webhook_secret
```

### 3. Database Setup
1. Open your Supabase SQL Editor.
2. Copy and execute the contents of `supabase/schema.sql` to generate the `products`, `clicks`, and `conversions` tables along with the RLS security policies.

### 4. Installation & Running Locally

```bash
# Move to the web application directory
cd apps/web

# Install dependencies strictly with npm
npm install

# Start the development server
npm run dev
```
Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🧪 Testing System (Self-Healing Ready)

Tetuku implements a strict Testing strategy combining Unit Tests for business logic and E2E Tests for user flows.

**Run Unit Tests (Vitest):**
```bash
npm run test:unit
```
*Tests the AI engine, fraud logic, and link generation (100% pass rate requirement).*

**Run E2E Tests (Playwright):**
```bash
npx playwright test
```
*Tests the full funnel: Browse Product → Click Affiliate Link → Edge Redirect → Verification.*

---

## 📈 Monetization & Funnel Strategy

1. **Traffic Generation**: Focus on SEO, TikTok Affiliate reviews, and organic sharing.
2. **Landing Page Optimization**: AI automatically surfaces products with the highest CVR and payouts.
3. **Click & Redirect**: Edge runtime records the click instantly and proxies the user to Shopee, Amazon, or Tokopedia.
4. **Conversion Postback**: Marketplaces fire a webhook back to `/api/conversion`, which maps the `click_id` to log the revenue inside Supabase.

---

*Designed and engineered with CTO-level standards to effortlessly scale past 100K users.*
