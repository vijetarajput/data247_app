# Product Requirements Document (PRD): DATA247 v3.0

**Product Name:** DATA247 (data247.co.in)
**Author & Product Lead:** Vijetasingh Rajput (Founder & Product Lead | Ex-Product Lead at NEBE)
**Status:** Partially implemented. Written 3 October 2026; status column updated December 2026.
**Original sprint plan:** 3–17 October 2026 (it did not finish on that timeline; see section 7).

> Feature status labels: **Built**, **Prototype** (UI exists, demo/static data), **Planned** (not built).

---

## 1. Version history (honest summary)

| Version | Dates | What happened |
| :--- | :--- | :--- |
| **v1.0** | Apr–Jun 2026 | Mobile PWA (React + Supabase) packaged for Android (TWA). 720+ MCQs, bilingual notes, MobSF scan. Play Store closed testing with 20 testers; never released to production; withdrawn. |
| **v1.5** | Jul 2026 | Tester feedback: tests and notes are easier on a PC. Rebuilt as a web app with a tutor marketplace concept. Paused before public launch to run live surveys with coaching-class students. |
| **v2.0 / v2.5** | Aug–Sep 2026 | Research only: live surveys with coaching-class students and coaching institutes, re-planning. No code. |
| **v3.0** | Oct 2026 → | Rebuild on Next.js 16 + Supabase. This PRD. In development. |

Full detail: [CHANGELOG.md](CHANGELOG.md).

---

## 1.1 Scope and build status (December 2026)

**In scope: DATA247 does four things.**
1. **Notes:** bilingual (English + Hinglish) study notes.
2. **MCQ tests:** topic and difficulty-wise practice tests.
3. **Interview Q&A:** HR, Technical, Behavioural and Managerial questions with answers.
4. **Video lectures:** one per lesson, based on my own notes.

| Section | Feature | Status |
| :--- | :--- | :--- |
| 5.1 | Notes + video lectures | Notes built, by language and module. Video section built, no lectures yet |
| 5.3 | MCQ tests | Practice by module built; questions not added yet |
| 5.4 | Interview Q&A | Planned (placeholder screens removed) |
| 5.5 | Founder support (book a call / email) | Planned. Replaces the tutor-marketplace screens (removed) |
| n/a | Auth, onboarding, dashboard | Built |
| 6 | Security & compliance | Partly built: Supabase Auth, privacy/terms pages. Row Level Security in `supabase/migrations` |

**Out of scope (dropped December 2026):** SQL playground (DuckDB-Wasm), programmatic SEO pages, resume reviewer, career story maker, community video-review wall, tutor marketplace.

---

## 2. Executive Summary & Product Vision

### 2.1 Vision Statement

**data247.co.in** aims to be a simple, bilingual (English + Hinglish) preparation platform for aspiring Data Analysts and Data Scientists in India: notes, video lectures, MCQ tests and interview Q&A in one place.

### 2.2 Core Product Pillars

1.  **Bilingual Accessibility (English + Hinglish):** Purpose-built curriculum localization ensuring Tier-2, Tier-3, and rural Indian learners master technical concepts without linguistic friction.
2.  **One simple loop:** notes → video lecture → MCQ test → interview Q&A.

---


## 3. Target Personas & Problem Definition

### 3.1 User Personas

| Persona | Background & Context | Core Pain Point | Desired Product Outcome |
| :--- | :--- | :--- | :--- |
| **Aspirant Data Analyst** *(Tier 2/3 & Rural India)* | College student / non-CS career switcher with low-spec hardware. | Cannot afford paid coaching; most platforms assume full English fluency. | Structured notes and practice in natural English/Hinglish, usable on a low-cost laptop or phone. |
| **Fresher / Junior (Data Analyst or Data Scientist)** | 0–2 years experience preparing for interviews. | Scattered content with no clear path to interview readiness. | A guided path: notes, videos, MCQ tests and interview Q&A. |

### 3.2 Critical Market Problems Solved
* **The Language Fluency Barrier:** Traditional data science platforms assume full English fluency, ignoring the reality that millions of Indian learners think and process technical concepts in bilingual Hinglish.

---

## 4. System Architecture & Technical Specifications

### 4.1 Technology stack

Built today: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase Auth + Postgres. Planned: hosting on Vercel. See [ARCHITECTURE.md](ARCHITECTURE.md).

---


## 5. Functional Scope & Feature Specifications

### 5.1 Bilingual Learning Hub (`/learning/[subject]/[lesson]`)
* **Dual-Language Notes:** toggle between English notes and Hinglish notes.
* **Video Lectures:** one video per lesson, based on my own notes, embedded in the lesson page.
* **Modular Curriculum:** Covers foundational to advanced analytical topics across SQL (Fundamentals, Types, Joins, Window Functions) and Python (Basics, Collections, Pandas, NumPy).

### 5.2 SQL playground: Dropped
The original 3 October draft planned an in-browser SQL playground (DuckDB-Wasm). In December 2026 I decided not to build it, so the focus stays on the core learn → practise → interview loop.

### 5.3 Interactive Practice & MCQ Engine (`/practice`)
* **Question bank (Planned):** the 720+ MCQs I wrote for v1.0 will be imported, segmented by track (Data Analyst vs. Data Scientist), topic, and difficulty (Easy, Medium, Hard).
* **Diagnostic Job-Ready Quiz:** 10-question evaluation identifying specific skill gaps with actionable review suggestions.
* **Persistence:** Streaks, bookmarks and scores stored per user in Supabase (Planned).

### 5.4 Interview Q&A (`/interview-prep`)
* **Structured Interview Guides:** Comprehensive question banks covering HR, Technical, Behavioral, and Managerial rounds.

### 5.5 Founder support (`/help`)
* **Book a call:** a learner who is stuck can book a short call with me (the founder), for example through a scheduling link.
* **Email the founder:** a simple contact option to email me directly.
* That is the whole support scope.
* Replaces the earlier tutor-marketplace idea (paid sessions with third-party tutors), which was dropped in December 2026.

---

## 6. Security, Compliance & DPDP Act 2023 Architecture

* **DPDP Act 2023 Compliance:** Transparent data handling, explicit age/consent check-points during account creation, and a user data deletion flow (Planned).
* **Header Hardening:** security headers in `next.config.ts` and a per-request Content-Security-Policy in `src/proxy.ts`.

## 7. Original two-week sprint plan (October 2026)

> This was the plan on 3 October. Phase 1 (foundation, design tokens, layout, navigation) was done. Phases 2–6 were not done in this window; the learning flow, admin UI and tutor screens were built instead by 22 November. Phases 2–3 (DuckDB-Wasm engine and playground) were later dropped. Phase 4 (SEO topic pages) was also dropped.

```text
[Oct 03 - Oct 05] Phase 1: Foundation, Design Tokens, Root Layout & Navigation
[Oct 06 - Oct 08] Phase 2: DuckDB-Wasm Engine & Web Worker Pipeline Integration
[Oct 09 - Oct 11] Phase 3: In-Browser Playground & TanStack Virtualized Table Grid
[Oct 12 - Oct 14] Phase 4: Dynamic Programmatic Routing (/sql/[topic]) & Schema Injection
[Oct 15 - Oct 16] Phase 5: Bilingual Content Hub Integration & Cross-Browser QA
[Oct 17, 2026]    Phase 6: Production Cutover, Vercel Edge Deployment, and Public Tagging
```

## 8. Non-Functional Requirements & Performance Budgets

* **First Contentful Paint (FCP):** < 0.9 seconds on 4G networks.
* **Lighthouse Performance Score:** > 95 across Performance, Accessibility, Best Practices, and SEO.
* **Browser Compatibility:** Full support for Chrome 92+, Firefox 90+, Safari 16.4+, and Edge.
* **Codebase Quality (target):** strict TypeScript, zero build warnings, and Conventional Commits (`feat:`, `fix:`, `docs:`, `perf:`).

---

## 9. Copyright

© 2026 Vijetasingh Rajput. All rights reserved. See [LICENSE](../LICENSE).
