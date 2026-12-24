# Product Requirements Document (PRD): DATA247 v3.0

**Product Name:** DATA247 (data247.co.in)
**Author & Product Lead:** Vijetasingh Rajput (Founder & Product Lead | Ex-Product Lead at NEBE)
**Status:** Live at data247.co.in (December 2026). Written 3 October 2026; status updated 24 December 2026.
**Original sprint plan:** 3–17 October 2026 (it did not finish on that timeline; see section 7).

> Feature status labels: **Built**, **Prototype** (UI exists, demo/static data), **Planned** (not built).

---

## 1. Version history (honest summary)

| Version | Dates | What happened |
| :--- | :--- | :--- |
| **v1.0** | Apr–Jun 2026 | Mobile PWA (React + Supabase) packaged for Android (TWA). 720+ MCQs, bilingual notes, MobSF scan. Play Store closed testing with 20 testers; never released to production; withdrawn. |
| **v1.5** | Jul 2026 | Tester feedback: tests and notes are easier on a PC. Rebuilt as a web app with a tutor marketplace concept. Paused before public launch to run live surveys with coaching-class students. |
| **v2.0 / v2.5** | Aug–Sep 2026 | Research only: live surveys with coaching-class students and coaching institutes, re-planning. No code. |
| **v3.0** | Oct 2026 → | Rebuild on Next.js 16 + Supabase. This PRD. Live at data247.co.in (December 2026). |

Full detail: [CHANGELOG.md](CHANGELOG.md).

---

## 1.1 Scope and build status (December 2026)

**In scope: DATA247 does four things.**
1. **Notes:** bilingual (English + Hinglish) study notes.
2. **MCQ tests:** topic and difficulty-wise practice tests.
3. **Interview Q&A:** questions with answers in English and Hinglish, by level (Beginner, Moderate, Advanced), plus hands-on Practical and Project sets.
4. **Video lectures:** one per lesson, based on my own notes.

| Section | Feature | Status |
| :--- | :--- | :--- |
| 5.1 | Notes + video lectures | Notes live for 4 modules in Hindi and English. Video section live, lectures coming soon |
| 5.3 | MCQ tests | Live: 400 MCQs, test with result screen |
| 5.4 | Interview Q&A | Live, more questions being added |
| 5.5 | Founder support (book a call / email) | Email built. Book a call Planned |
| n/a | Auth, onboarding, dashboard, admin dashboard | Built |
| 6 | Security & compliance | Built: Supabase Auth, Row Level Security, privacy and terms pages, account deletion |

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

Built today: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase Auth + Postgres + Storage, hosted on Vercel (Singapore). See [ARCHITECTURE.md](ARCHITECTURE.md).

---


## 5. Functional Scope & Feature Specifications

### 5.1 Bilingual Learning Hub (`/notes/[module]`, `/videos/[module]`)
* **Dual-Language Notes:** pick Hindi or English notes, read the PDF on the page, and mark a note as done.
* **Video Lectures:** one video per lesson, based on my own notes, embedded in the lesson page.
* **Modular Curriculum:** Four modules: SQL, Python, Excel and Power BI.

### 5.2 SQL playground: Dropped
The original 3 October draft planned an in-browser SQL playground (DuckDB-Wasm). In December 2026 I decided not to build it, so the focus stays on the core learn → practise → interview loop.

### 5.3 MCQ tests (`/mcq/[module]`)
* **Question bank (Built):** 400 MCQs by module, topic and level (Beginner, Intermediate, Advanced), uploaded from Excel on the admin page.
* **Test:** move back and forward, submit at any time, and see each question as correct, wrong or not answered, with an explanation.
* **Persistence (Built):** answers are saved per learner in Supabase, so a refresh keeps them.

### 5.4 Interview Q&A (`/interview`)
* **Levels:** Beginner, Moderate and Advanced, plus a hands-on Practical set and Project questions.
* **Format:** each item is a direct question, then the interviewer's next question, in English and Hinglish. Learners practise one question at a time.

### 5.5 Founder support (`/help`)
* **Email the founder (Built):** an email link on the Help page and the landing page.
* **Book a call (Planned):** a learner who is stuck can book a short call with me (the founder), for example through a scheduling link.
* That is the whole support scope.
* Replaces the earlier tutor-marketplace idea (paid sessions with third-party tutors), which was dropped in December 2026.

---

## 6. Security, Compliance & DPDP Act 2023 Architecture

* **DPDP Act 2023 Compliance:** Transparent data handling, explicit age/consent check-points during account creation, and a user data deletion flow (Built: Settings → Delete account).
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
