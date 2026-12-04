# KELVYNT Technologies — Corporate Website (MERN Stack + Next.js)

Official corporate website and protected content/enquiry administration platform for **KELVYNT Technologies**, built according to the Startup Edition Software Requirements Specification (Version 1.1) and Brand Guidelines.

## Visual Direction & Motion

- **Theme Ratio**: 60% Off-White (`#F6F7F4`) reading foundation / 40% Charcoal & Carbon (`#1A1A1A`, `#060807`) high-impact dark sections with Primary Citrine (`#D4DF55`) & Teal Green (`#2BBF9A`) accents and **Manrope** typography.
- **Dark Hero & Interactive Motion**: Canvas force-field node network (`HeroCanvas`), flowing citrine-teal gradient ribbons, interactive `HeroConsole` architecture tabs, cursor-tracking `SpotlightDarkCard` service bento grid, interactive 7-stage `CareerJourneyStepper`, `TechTracksExplorer`, and shimmering pill CTAs—all respecting `prefers-reduced-motion` via Framer Motion `MotionConfig`.
- **Brand Logo**: Uses `public/images/KELVYNT Neon Ribbon Logo.png` across dark header, footer, and admin surfaces plus responsive `K` ribbon monogram icon.

## Architecture Overview (MERN + Next.js)

- **Next.js 15 (App Router, TypeScript, Tailwind CSS, Framer Motion)**: Public SEO-ready website (`app/`, `components/`, `styles/`), structured metadata (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`), JSON-LD Schema markup, and same-origin API proxy (`app/api/v1/[...path]/route.ts`).
- **Express.js & Node.js (`server/`)**: RESTful corporate API (`server/src/app.ts`) handling public CMS endpoints, validated enquiry submissions with rate limiting and private attachment uploads (`multer` 2.x + magic-byte validation), JWT `HttpOnly` cookie authentication, RBAC permissions, and audit logging.
- **MongoDB & Mongoose (`server/src/models/`)**: Stores corporate services, portfolio projects/blueprints, Career Development programs, insights articles, corporate pages, site settings, business enquiries, corporate staff accounts, and activity logs.
- **Strict Scope Boundary**: Zero student registration/login, personal dashboards, assessments, attendance, resumes, or certificates are stored in the corporate database.

## Quick Start

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm test
npm run build
```

## Routes Implemented

- `/` — Home (Dark animated hero, dual verticals, Dark Services Bento, 7-Stage Career Journey, 6 Technical Tracks, Proposed Pilot Pricing, Portfolio & Insights)
- `/about` — Startup story, mission, vision, 6-stage process & approved team governance
- `/services` & `/services/[slug]` — 8 Technology Service categories with deliverables, exclusions, FAQs & contextual quote links
- `/portfolio` & `/portfolio/[slug]` — Approved projects & reference architecture blueprints
- `/career-development` — Core offering landing page (7-stage journey, 6 technical tracks, 8 career-readiness modules, transparent pilot pricing & important promise)
- `/programs` & `/programs/[slug]` — Programs listing & detail pages with anchored non-enrolment enquiry form
- `/for-colleges` & `/for-businesses` — Institutional workshops/group cohorts & B2B solutions
- `/insights` & `/insights/[slug]` — Searchable, category-filtered articles with SEO & Article JSON-LD
- `/contact` — Tabbed Project, General, Program, and College Enquiry Center
- `/privacy-policy` & `/terms` — Corporate privacy & terms pages
- `/admin/*` — Role-protected CMS (`Super Admin`, `Content Editor`, `Enquiry Manager`)
