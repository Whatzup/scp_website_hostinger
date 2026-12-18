# KD AC | Super Cool Projects — Website Implementation Summary, Logic Citations & Code Review

**Project:** `super-cool-project-kd-ac` (`KD AC | Super Cool Projects`)  
**Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (`motion/react`), Lucide React, `jsPDF`, Express, Drizzle ORM, PostgreSQL (`pg`)  
**Deployment Targets:** Hostinger (Static SPA / Node.js ESM via `server.js`), Vercel (`api/index.js` + `vercel.json`)

---

## 1. What Has Been Implemented

### 1.1 Application Architecture & Routing (`src/App.tsx`, `index.html`, `src/index.css`)
- **Single-Page Application (SPA) with Hash Routing:** Manages 7 top-level views (`home`, `services`, `industries`, `projects`, `careers`, `faq`, `contact`) synchronized with `window.location.hash` and `window.history.pushState` (`src/App.tsx:37-114`).
- **Nested Services View:** Switches between `overview` (`ServicesBento`) and `details` (`ServiceDetailPage`) with Framer Motion (`motion/react`) `<AnimatePresence>` page transitions (`src/App.tsx:49-51, 314-367`).
- **Branding & Styling:** Configured with `@tailwindcss/vite` and custom CSS theme tokens (`--color-primary: #002045`, `--color-secondary: #1960a3`, `--color-cta-accent: #F6AD55`, `--color-ice-blue: #BEE3F8`) in `src/index.css:4-27`. Tab title set to `Super Cool Project (KD AC)` in `index.html:7` and `metadata.json:2`.

### 1.2 Implemented Frontend Modules (`src/components/`)

| Component | File | Implemented Functionality |
|---|---|---|
| **Navigation & Emergency Ticker** | `src/components/Header.tsx` | Fixed top navigation bar, scrolling 24/7 Emergency SLA marquee banner, active page underline state, My Bookings modal trigger, Get Estimate CTA, and responsive mobile drawer. |
| **Hero & Accreditations** | `src/components/Hero.tsx` | Company positioning, GST (`06AVSPJ3528R1ZR`) and MSME (`UDYAM-DL-03-0145281`) interactive verification popups, `10,000+ TR` and `500+` KPI badges, and smooth scroll to calculator. |
| **Brand Partnerships** | `src/components/DealerShowcase.tsx` | Inline SVG logos for Daikin and Voltas (avoiding external hotlink failures) and an interactive Partnership Certificate modal (`AUTH/DKN/2026/0892`, `AUTH/VLT/2026/0471`). |
| **Value Propositions & Tips** | `src/components/WhyChooseUs.tsx` | 8 clickable credential cards with specification modals + a Commercial Energy Efficiency "Smart Tips Guide" modal. |
| **TR & ROI Calculator** | `src/components/CapacityCalculator.tsx` | Real-time 3-column HVAC thermal load (TR), equipment tier recommendation, annual kWh/cost savings (Fixed Speed vs. VRV), 24-month EMI lease calculator, and ESG tree offset estimator. |
| **8-Field Lead Capture Form** | `src/components/CallbackForm.tsx` | Validated lead form (name, 10-digit mobile, email, company, project type, requirement type, city, brief) with selectable CTA themes (`consultation`, `visit`, `estimate`) wired to `POST /api/leads`. |
| **Company Profile Deck & PDF** | `src/components/CompanyProfileDeck.tsx` | 13-slide interactive corporate presentation (autoplay, keyboard arrow/spacebar navigation, Fullscreen API) + programmatic 16:9 landscape PDF generator using `jsPDF` (`Super_Cool_Project_Company_Profile_2026.pdf`). |
| **Services Catalog & Specs** | `src/components/ServicesBento.tsx`, `src/components/ServiceDetailPage.tsx` | 9-card service grid with specification popovers (`ServicesBento`) and 6 deep-dive engineering spec sheets (`SERVICE_SPECS`) detailing formulas, copper/GI steel gauges, standards, and NCR deployments. |
| **Industries Dossier** | `src/components/IndustriesServed.tsx` | 10 sector cards (Offices, Factories, Hotels, Hospitals, Retail, Restaurants, Schools, Warehouses, Data Centers, Residences) opening detailed engineering dossier modals. |
| **Projects, Map & Telemetry** | `src/components/BeforeAfterSlider.tsx`, `src/components/InteractiveProjectMap.tsx`, `src/components/AwardsAndShowcase.tsx` | Category-filtered project portfolio (`SAVED_PROJECTS`), custom SVG Delhi NCR coordinate map (`MAP_PINS_DATA`), 4 awards, 4 downloadable `.txt` credential files, and a simulated 360° pan/zoom site telemetry viewer. |
| **Execution Process & Trust** | `src/components/HowItWorks.tsx`, `src/components/ClientLogos.tsx`, `src/components/BuiltOnTrust.tsx` | 10-stage interactive construction timeline (`STEPS`), 4 client sector showcase groups (`ClientLogos`), and animated KPI counters (`BuiltOnTrust`). |
| **Careers, Blog, FAQ & Reviews** | `src/components/CareersSection.tsx`, `src/components/LatestTips.tsx`, `src/components/FAQReviews.tsx` | 4 job openings with simulated application modal, 3 full engineering articles (`ARTICLES`), category-filtered FAQ accordion, and `localStorage`-backed customer reviews with live average rating. |
| **Contact, Booking & Support** | `src/components/ContactPage.tsx`, `src/components/BookingModal.tsx`, `src/components/MyBookingsModal.tsx`, `src/components/WhatsAppWidget.tsx`, `src/components/Footer.tsx` | Consultation form with deterministic engineer assignment, 2-step site survey booking modal (`POST /api/leads` + `localStorage`), appointment manager, floating WhatsApp preset launcher, and footer with `/api/health` DB status badge. |

### 1.3 Backend, Database & Deployment (`server.ts`, `src/server-app.ts`, `src/db/`)
- **Express Server (`server.ts`, `src/server-app.ts`):**
  - Serves Vite middleware in development and static `dist/` with SPA wildcard fallback in production (`server.ts:40-52`).
  - Logo fallback routes (`/logo.jpeg`, `/logo.jpg`) checking `public/`, `src/assets/`, and `dist/` (`server.ts:11-37`).
  - API Endpoints (`src/server-app.ts`):
    - `GET /api/health`: Runs `ensureTablesExist()` and `SELECT 1` to report DB connectivity and provider label without crashing on failure (`src/server-app.ts:25-52`).
    - `POST /api/leads`: Validates required fields, inserts into PostgreSQL `leads` table via Drizzle ORM, and falls back to an in-memory `memoryLeads` array if the database is unconfigured or unreachable (`src/server-app.ts:55-145`).
    - `POST /api/users/sync`, `GET /api/leads`, `PUT /api/leads/:id`: Protected by `requireAuth` (`src/middleware/auth.ts`), querying/updating PostgreSQL merged with `memoryLeads`.
- **Database Layer (`src/db/index.ts`, `src/db/schema.ts`, `src/db/users.ts`):**
  - Multi-provider PostgreSQL pool initialization checking `NEON_DATABASE_URL`, `DATABASE_URL`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `DATABASE_URL_UNPOOLED`, `POSTGRES_URL_NON_POOLING`, or `PG*` / `SQL_*` object env vars (`src/db/index.ts:10-46`).
  - Lazy DDL table bootstrapping (`CREATE TABLE IF NOT EXISTS users` / `leads`) wrapped in non-fatal error handling (`src/db/index.ts:114-160`).
- **Build & Hosting Setup (`package.json`, `vercel.json`, `.htaccess`, `public/.htaccess`):**
  - `npm run build` compiles Vite assets to `dist/`, bundles `server.ts` as an ES Module (`--format=esm` with a `createRequire` banner) to root `server.js`, bundles `dist/server.cjs`, and outputs Vercel serverless handler `api/index.js` (`src/api-entry.ts`).

---

## 2. Logic & Calculations Citation (Inside Codebase)

### 2.1 Estimated TR Loading, Energy ROI & EMI Calculations (`src/components/CapacityCalculator.tsx`)
All core engineering and financial calculations reside client-side in `CapacityCalculator.tsx:18-58`:

1. **Building Footprint Factor (`baseAreaFactor`, lines 19–26):**
   - `Data Center`: `155` sq ft/TR
   - `Restaurant / Kitchen`: `230` sq ft/TR
   - `Hospital / Clinic`: `320` sq ft/TR
   - `Corporate Office`: `370` sq ft/TR
   - `Hotel / Resort`: `400` sq ft/TR
   - `Luxury Residence`: `480` sq ft/TR
   - `Warehouse / Factory`: `650` sq ft/TR
   - Default fallback: `450` sq ft/TR
2. **Total Cooling Capacity in Tons of Refrigeration (`recommendedTR`, lines 28–31, 172):**
   ```ts
   areaTR = area / baseAreaFactor
   occupancyTR = occupancy * 0.033 // ~400 BTU/hr per person ÷ 12,000 BTU/hr per TR
   rawTR = areaTR + occupancyTR
   recommendedTR = Math.round(rawTR * 2) / 2 // Rounds to nearest 0.5 TR
   nominalBTU = recommendedTR * 12000       // Displayed at line 172
   ```
3. **Equipment Architecture Tier Selection (lines 191–195):**
   - `recommendedTR >= 50` → `'Central scroll-chiller plant series'`
   - `12 <= recommendedTR < 50` → `'Multi-Zone Variable Flow VRV'`
   - `recommendedTR < 12` → `'Integrated hidden light ducted units'`
4. **Annual Electricity Consumption & Cost Savings (lines 37–46):**
   ```ts
   nonVrvLoadKw = recommendedTR * 1.25
   vrvLoadKw = recommendedTR * 0.76
   nonVrvAnnualKwh = nonVrvLoadKw * operatingHours * 300 // Assumes 300 cooling days/yr
   vrvAnnualKwh = vrvLoadKw * operatingHours * 300
   annualNonVrvCost = nonVrvAnnualKwh * powerCost
   annualVrvCost = vrvAnnualKwh * powerCost
   annualSavings = annualNonVrvCost - annualVrvCost
   ```
5. **Commercial HVAC Lease EMI & Payback (lines 50–58):**
   ```ts
   estimatedSystemCost = recommendedTR * 80000 // ₹80,000 per TR
   downPayment = estimatedSystemCost * 0.2   // 20% upfront
   principalAmount = estimatedSystemCost - downPayment
   flatInterest = 0.095                      // 9.5% p.a. flat interest
   monthsVal = 24
   totalInterest = principalAmount * flatInterest * (monthsVal / 12)
   monthlyEmi = Math.round((principalAmount + totalInterest) / monthsVal)
   paybackYears = Number((estimatedSystemCost / annualSavings).toFixed(1.5)) // Dead code & invalid arg
   ```
6. **ESG Tree Offset Metric (line 287):**
   ```ts
   treesPlanted = Math.round(annualSavings / 2153)
   ```

### 2.2 Other Quantitative & Algorithmic Logic Across Components
- **Dynamic Customer Review Rating (`src/components/FAQReviews.tsx:62-65`):**
  ```ts
  averageRatingStr = (reviews.reduce((acc, curr) => acc + curr.rating, 0) / (totalReviewsCount || 1)).toFixed(1)
  ```
  Combined with `Math.round(Number(averageRatingStr))` at line 169 for star-icon rendering.
- **Animated KPI Counter Stepping (`src/components/BuiltOnTrust.tsx:15-36`):**
  Runs a `45ms` `setInterval` incrementing `projects (+20 → 500)`, `clients (+2 → 50)`, `tr (+400 → 10000)`, `pros (+1 → 20)`, and `years (+1 → 10)`.
- **Mobile Horizontal Scroll Carousel Pagination:**
  Repeated across `App.tsx:58`, `ServicesBento.tsx:25`, `DealerShowcase.tsx:50`, `IndustriesServed.tsx:34`, `WhyChooseUs.tsx:12`, `LatestTips.tsx:13`, and `CareersSection.tsx:14`:
  ```ts
  Math.min(maxIndex, Math.max(0, Math.round(scrollLeft / (clientWidth * 0.8))))
  ```
- **360° Simulated Drone Pan/Zoom Transform (`src/components/AwardsAndShowcase.tsx:280-281`):**
  ```ts
  transform: `scale(${zoomLevel}) rotate(${(panAngle - 120) / 10}deg)`
  objectPosition: `${(panAngle / 240) * 100}% center`
  ```
- **Deterministic Engineer Round-Robin Assignment (`src/components/ContactPage.tsx:107`):**
  ```ts
  const randomEngineer = engineersList[data.lead.id % engineersList.length];
  ```
- **Programmatic 16:9 PDF Layout & Wrapping (`src/components/CompanyProfileDeck.tsx:83-746`):**
  Computes multi-column card coordinates (`x = 45 + (i % 3) * 245`, `y = 110 + Math.floor(i / 3) * 135`) on an `[800, 450]` px canvas and wraps descriptions with `doc.splitTextToSize(...)`.
- **Static Reference Engineering Formulas (`src/components/ServiceDetailPage.tsx`):**
  Displays formulas in `SERVICE_SPECS`: `Q = MCFM × 1.08 × ΔT` (line 51), `L_spacing ≤ 2.4 meters` (line 73), `Chilled Water GPM = (Tons of Cooling × 24) / ΔT` (line 95), `EE Ratio = Cooling BTU / Wattage` (line 117), `Zonal Cooling Load` (line 139), and `SHR = Sensible Heat / Total Heat` (line 161).

---

## 3. Comprehensive Code Review

### 3.1 Critical Security & Backend Issues
1. **Authentication Bypass in `src/middleware/auth.ts:11-27`:**
   - `requireAuth` reads `req.headers.authorization` and then ignores it, unconditionally setting `req.user` to a hardcoded bypass user (`admin-local-bypass-uid`, `aijaz523@gmail.com`) and calling `next()`.
   - **Impact:** Anyone on the internet can hit `GET /api/leads` (exposing all customer names, phone numbers, emails, and addresses), `PUT /api/leads/:id` (modifying lead statuses), and `POST /api/users/sync`. Also, `ADMIN_EMAILS` defined in `.env.example` is never enforced.
2. **Unvalidated Path Parameter & Status in `PUT /api/leads/:id` (`src/server-app.ts:178-212`):**
   - `Number(id)` is not checked with `Number.isInteger(numId) && numId > 0`, and `status` accepts any arbitrary string rather than an allowed enum (`Pending`, `Contacted`, `In Progress`, `Closed`).
3. **Hardcoded Port `3000` in `server.ts:8`:**
   - `const PORT = 3000;` ignores `process.env.PORT`. Managed Node.js hosts (including Hostinger's Passenger/Node app runner) frequently assign a dynamic `PORT` via environment variables; hardcoding `3000` can prevent reverse-proxy binding in production.
4. **In-Memory Fallback Volatility (`src/server-app.ts:21-22`):**
   - `memoryLeads` is lost on process restart or across serverless invocations (`api/index.js`), and `nextMemoryId` starts at `1` on each boot, potentially colliding with PostgreSQL serial IDs if DB connectivity flaps.
5. **No Server-Side Email/Phone Format Validation on `POST /api/leads` (`src/server-app.ts:70-85`):**
   - Only checks `.trim()` non-emptiness; malformed phone numbers, oversized payloads, or invalid emails are accepted directly by the API.

### 3.2 Calculation & Logic Bugs
1. **`toFixed(1.5)` & Unused `paybackYears` (`src/components/CapacityCalculator.tsx:58`):**
   - `Number((estimatedSystemCost / annualSavings).toFixed(1.5))` passes a float (`1.5`) to `toFixed()`, which JavaScript silently truncates to `1`. Furthermore, `paybackYears` is never rendered in the UI, and if `annualSavings` were `0` (e.g., if `operatingHours` or `powerCost` were 0), it would produce `Infinity`.
2. **Mismatched Constants & Hardcoded Percentage (`src/components/CapacityCalculator.tsx:35-38, 49-50, 259`):**
   - Line 35 comment says `1.3 kW` while line 37 uses `1.25`; line 36 comment says `0.78 kW` while line 38 uses `0.76`; line 49 comment says `₹85,000` while line 50 uses `80000`.
   - Line 259 hardcodes `"42% Power Cut"`, whereas `(1.25 - 0.76) / 1.25 = 39.2%`.
3. **Flawed ESG Tree Offset Formula (`src/components/CapacityCalculator.tsx:287`):**
   - `Math.round(annualSavings / 2153)` divides **rupees saved** by a constant instead of computing `(nonVrvAnnualKwh - vrvAnnualKwh) * 0.82 / 21` (kWh saved × grid emission factor ÷ annual CO₂ uptake per tree). As a result, selecting a ₹12/kWh tariff makes the calculator claim nearly double the trees planted for the exact same energy conservation!
4. **Global Spacebar Hijack (`src/components/CompanyProfileDeck.tsx:67-79`):**
   - `window.addEventListener('keydown', ...)` calls `e.preventDefault()` on `' '` (Space) and Arrow keys regardless of focus. Because `CompanyProfileDeck` is rendered on the Home page, pressing Space while typing in `CallbackForm` or `BookingModal` inserts nothing and advances slides instead!
5. **Broken Conditionals in `ServiceDetailPage.tsx:394, 405`:**
   - Checks `currentSpec.copperPipeThickness !== 'Non-applicable'` and `currentSpec.ductSteelGauge !== 'Non-applicable'`, but `SERVICE_SPECS` defines strings such as `'Non-applicable (Air distribution layout)'` (line 74) and `'Non-applicable (Chilled water loop distribution...)'` (line 97). Because strict inequality fails, non-applicable fields still render in the modal.
6. **Booking Category Pre-fill Mismatch (`src/components/BookingModal.tsx:38, 53-54`):**
   - Checks `['residential', 'commercial', 'industrial', 'amc'].includes(selectedCategory)` and calls `setServiceType('industrial')`, yet `SERVICE_CATEGORIES` in `src/data.ts:473-486` has `'industrial-cooling'` (not `'industrial'`). Also, passing `srv.id` (`vrv-vrf`, `ducted-ac`) from `ServicesBento.tsx:316` doesn't match `buildingTypesList` or `SERVICE_CATEGORIES` consistently.

### 3.3 UI, Routing, & Browser Compliance Bugs
1. **Invalid / Non-Existent Tailwind Utility Classes:**
   - Multiple components use arbitrary shade numbers that do not exist in Tailwind CSS v4 (`slate-205`, `sky-305`, `slate-350`, `slate-355`, `slate-450`, `slate-650`, `slate-705`, `slate-850`, `slate-55`, `slate-150`, `red-150`, `emerald-150`, `emerald-405`, `blue-105`, `red-750`, `sky-450`, `duration-350`, `w-84 h-84`). Tailwind ignores undefined classes, causing borders, hover colors, and transitions to silently disappear.
2. **Broken Internal Anchor Links & Unwired CTAs:**
   - `Footer.tsx:64-68` links to `#services`, `#contact`, `#why-choose-us`. Because `App.tsx` treats `window.location.hash` as page routes (not section scrolling) and `#why-choose-us` isn't a valid page, those links fail when viewing non-Home tabs.
   - `InteractiveProjectMap.tsx:149-156` links to `#booking-section`, an ID that does not exist in the DOM.
3. **Use of `window.alert` / `window.confirm` & Incorrect `window.open`:**
   - `BookingModal.tsx:140`, `ContactPage.tsx:135`, `BeforeAfterSlider.tsx:119` use `alert(...)`, and `MyBookingsModal.tsx:42` uses `confirm(...)` (blocked in many sandboxed iframes and poor UX).
   - `WhatsAppWidget.tsx:41` calls `window.open(waUrl, '_blank', 'referrerPolicy=no-referrer')` — `referrerPolicy` is not a valid `window.open` feature string (should be `'noopener,noreferrer'`).
4. **Inconsistent Contact Details & Mock/Placeholder Copy Exposed in UI:**
   - **Phone/Email/Address mismatch:** `Header.tsx`, `Hero.tsx`, `CallbackForm.tsx`, `ContactPage.tsx`, `WhatsAppWidget.tsx`, and `Footer.tsx` display `+91 99066 66452`, `book@supercool.in`, and `G-14, Sector 49, Sohna Road`; meanwhile `CompanyProfileDeck.tsx` (both UI slides and exported PDF) displays `9718145302`, `supercoolproject03@gmail.com`, `https://kd-ac-scp.vercel.app/`, `FF-18 Signature Global, The Signum 36`, and `H Block 1159, Sector 57`.
   - **MSME & Experience mismatch:** `Hero.tsx:263` displays `UDYAM-DL-03-0145281` ("Small Enterprise"), `AwardsAndShowcase.tsx:94` outputs `UDYAM-HR-03-0982D`, and `CompanyProfileDeck.tsx` states `Micro Enterprise` (`7+ yrs`, est. `2018`), while `BuiltOnTrust.tsx` animates `10+ Years` and `WhyChooseUs.tsx:90` claims `550+` projects (`Hero.tsx:177` says `500+`).
   - **Internal Design Notes Leaked in UI:** `BuiltOnTrust.tsx:68` renders `"Why: Creates instant trust within 5 seconds..."` and `CareersSection.tsx:63` renders `"Why: Makes company appear highly structured..."`.
   - **Vercel Error Copy on Hostinger:** `CallbackForm.tsx:96`, `BookingModal.tsx:100`, and `ContactPage.tsx:98` show `"Vercel Server Connection Notice..."` on non-JSON responses.
   - **Fake Downloads & Mocked Submissions:** `BeforeAfterSlider.tsx:119` only shows an `alert()` instead of downloading a PDF; `AwardsAndShowcase.tsx:78-105` downloads `.txt` files labeled as `"certified PDF dossier placeholder"` despite UI saying `"Save certified PDF records"`; `CareersSection.tsx:25-46` fakes submission via `setTimeout`; `BeforeAfterSlider.tsx:97-98` uses identical URLs for `beforeImg` and `afterImg`; `Footer.tsx:142-150` displays internal DB telemetry (`DB: None/Locally Configured`) in the public footer.
5. **Miscellaneous Code Hygiene:**
   - `Hero.tsx:10` has unused `videoOpen` state; `ServiceDetailPage.tsx` has typos (`Sola Gain`, `Sandard`); `WhatsAppWidget.tsx:55` uses an external `lh3.googleusercontent.com/aida-public/...` avatar URL; `index.html:6` links `/logo.jpg` while `public/` stores `logo.jpeg`; `index.html` lacks `<meta name="description">` and OpenGraph tags.
   - `package.json` has `vite`, `@types/pg`, and `drizzle-kit` in `dependencies` rather than `devDependencies`, and builds both `server.js` (ESM) and `dist/server.cjs` (CJS) redundantly.

---

## 4. Suggested Changes & Improvements

### Priority 1 — Security & Server Reliability
1. **Enforce Real Token Verification in `src/middleware/auth.ts`:**
   - Remove the hardcoded admin bypass. Validate a signed JWT / Firebase ID token or signed session cookie from `Authorization: Bearer <token>`, verify `email` against `process.env.ADMIN_EMAILS`, and return `401 Unauthorized` / `403 Forbidden` when invalid.
2. **Respect Dynamic `PORT` & Validate Route Inputs (`server.ts`, `src/server-app.ts`):**
   - Change `const PORT = 3000;` in `server.ts:8` to `const PORT = Number(process.env.PORT) || 3000;`.
   - Validate `id` (`Number.isInteger(numId) && numId > 0`) and restrict `status` to `['Pending', 'Contacted', 'In Progress', 'Closed']` in `PUT /api/leads/:id`.
   - Add mobile number (`10-digit`) and email regex validation in `POST /api/leads`.

### Priority 2 — Fix Calculation & Interactive Bugs
3. **Correct `CapacityCalculator.tsx` Formulas & Dead Code:**
   - Align comments and constants (`1.25 kW/TR`, `0.76 kW/TR`, `₹80,000/TR`), compute the actual savings percentage dynamically (`Math.round(((nonVrvLoadKw - vrvLoadKw) / nonVrvLoadKw) * 100)` → `39%`), fix `.toFixed(1)` and display `paybackYears` safely (guarding `annualSavings > 0`), and calculate trees planted from actual kWh saved (`Math.round(((nonVrvAnnualKwh - vrvAnnualKwh) * 0.82) / 21)`).
4. **Scope Keyboard Shortcuts in `src/components/CompanyProfileDeck.tsx`:**
   - Ignore `keydown` events when `document.activeElement` is an `INPUT`, `TEXTAREA`, or `SELECT` (or only bind keyboard shortcuts when `isFullscreen` is true or the deck container has focus).
5. **Fix `ServiceDetailPage.tsx` Non-Applicable Checks & Typos:**
   - Use `!currentSpec.copperPipeThickness.startsWith('Non-applicable')` and `!currentSpec.ductSteelGauge.startsWith('Non-applicable')`, and fix `"Solar Gain"` / `"Standard"`.
6. **Fix `BookingModal.tsx` & `InteractiveProjectMap.tsx` Wiring:**
   - Map `ServicesBento` and `ServiceDetailPage` IDs cleanly to `SERVICE_CATEGORIES` / `buildingTypesList` inside `BookingModal.tsx`.
   - Pass `onOpenBooking` to `InteractiveProjectMap.tsx` so its CTA button opens `BookingModal` instead of scrolling to a missing `#booking-section`.

### Priority 3 — Replace Fake/Broken UI & Unify Brand Data
7. **Remove Exposed Internal Notes, Telemetry & Alerts:**
   - Remove the placeholder quotes in `BuiltOnTrust.tsx:64-69` and `CareersSection.tsx:62-64`, and remove the public `DB:` status pill from `Footer.tsx:142-150`.
   - Replace `alert()` / `confirm()` in `BookingModal.tsx`, `ContactPage.tsx`, `MyBookingsModal.tsx`, and `BeforeAfterSlider.tsx` with inline error/confirmation banners.
   - Update non-JSON API error messages in `CallbackForm.tsx`, `BookingModal.tsx`, and `ContactPage.tsx` to generic user-friendly messages (removing `"Vercel Server Connection Notice"`).
8. **Consolidate Real PDF Generation & Contact Constants:**
   - Extract a shared `src/config/company.ts` file as the single source of truth for phone, email, addresses, GSTIN, Udyam number, and brand certificates so `Hero`, `Footer`, `ContactPage`, `AwardsAndShowcase`, and `CompanyProfileDeck` never contradict each other.
   - Reuse the `jsPDF` generator (or serve a real static PDF from `public/`) for the download buttons in `BeforeAfterSlider.tsx` and `AwardsAndShowcase.tsx`, and wire `CareersSection.tsx` applications to a backend endpoint (e.g., `POST /api/careers` or `POST /api/leads` with `requirementType: 'Career Application'`).
9. **Clean Up Tailwind v4 Classes, Assets & Build Config:**
   - Replace invalid Tailwind shades (`slate-205`, `sky-305`, `slate-350`, `slate-450`, etc.) with standard Tailwind v4 tokens (`slate-200`, `sky-300`, `slate-300`, `slate-400`).
   - Fix `WhatsAppWidget.tsx` to use a local/bundled avatar asset and `window.open(waUrl, '_blank', 'noopener,noreferrer')`.
   - Add `<meta name="description">`, `og:title`, `og:description`, and update `<link rel="icon" href="/logo.jpeg">` in `index.html`.
   - Move `vite`, `drizzle-kit`, and `@types/pg` to `devDependencies` in `package.json`, and remove redundant `dist/server.cjs` build output if Hostinger uses `server.js`.
