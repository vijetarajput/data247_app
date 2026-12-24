<p align="center">
  <img src="assets/Banner.png" alt="DATA247 banner" width="100%" />
</p>

# DATA247: data-career prep for Indian learners, in English and Hinglish

DATA247 is a solo-built EdTech product that helps aspiring Data Analysts and Data Scientists in India prepare for jobs. The main audience is learners from Tier-2 and Tier-3 cities who find English-only platforms hard to use. Content comes in parallel **English and Hinglish** editions.

**Built by:** Vijetasingh Rajput, solo founder (bootstrapped, Ahmedabad, India). Since May 2026 I have done every role myself; see [Who built what](#who-built-what).
**What it offers (v3.0 scope):** 1) bilingual **notes**, 2) **MCQ tests**, 3) **interview Q&A**, 4) **video lectures**. Plus simple founder support: learners who need help can **email the founder** (a **book-a-call** option is planned). Nothing more, on purpose.

**Status (December 2026):** v3.0 is **live at [data247.co.in](https://data247.co.in)**. Notes for 4 modules (SQL, Python, Excel, Power BI) in Hindi and English, 400 MCQs with a test and result screen, and the Interview page are open to learners. Video lectures are coming soon. This repository contains the v3.0 code plus the history of the v1.0 mobile app and the v1.5 web attempt that came before it.

> **How to read this repo:** every feature in these docs is labelled **Built**, **Prototype** (UI exists, data is demo/static) or **Planned** (not built yet). If something is not in the code, the docs say so.

---

## Product journey

DATA247 has been through two pivots in 2026. The story is told honestly here, because the lessons shaped the current version.

| Version | When | What it was | Outcome |
|---|---|---|---|
| **v1.0** | Apr–Jun 2026 | Mobile-first PWA packaged for Android (TWA) with 720+ MCQs, flashcards, a daily drill, interview guides and a salary calculator. Built on React and Supabase. | APK built and security-scanned (MobSF, June 2026). Reached Google Play closed testing with 20 testers; never released to production. **Withdrawn from the Play Store; the web build is still online** <!-- TODO(Vijeta): add URL -->. |
| **v1.5** | Jul 2026 | Testers said taking mock tests and reading notes felt more comfortable on a PC than a phone, so I rebuilt it as a web app and added a tutor-booking marketplace and career tools. | **Paused before a public launch** so I could first run live surveys with coaching-class students and validate what to build. The code is not in this repo. |
| **v2.0 / v2.5** | Aug–Sep 2026 | Research: live surveys with coaching-class students, a survey of coaching institutes, and re-planning scope. | **Research only.** No production code from this period. |
| **v3.0** | Oct 2026 → now | Rebuilt from scratch on Next.js 16, React 19, TypeScript, Tailwind and Supabase, with a fresh design system and 29 HTML mockups. | **Live at data247.co.in** (December 2026). See status below. |

**What I learned** (details in [docs/CHANGELOG.md](docs/CHANGELOG.md)):
- **Listen to how learners actually study.** Feedback from the 20 v1.0 testers showed that long test series and study notes work better on a PC than on a phone. That feedback drove the move from mobile to web.
- **Validate before packaging.** Play Store packaging, store compliance and security hardening took effort before demand was proven.
- **Core loop first.** v1.5 tried to add a marketplace and extra tools at once. I paused it to survey real students first. v3.0 keeps scope small: the learning flow first.

---

## v3.0: what is in the code today

| Area | Status | Where |
|---|---|---|
| Landing page (white and blue, responsive) with a 3-question sample quiz | Built | `src/app/page.tsx` |
| Email + Google sign-in, OAuth callback, session refresh | Built (Supabase Auth) | `src/app/(public)/login`, `src/app/auth/callback`, `src/proxy.ts` |
| 3-step onboarding that saves a learner profile | Built (writes to Supabase `users` table) | `src/app/(public)/onboarding` |
| Learner dashboard with saved progress | Built | `src/app/(dashboard)/dashboard` |
| Notes: Hindi and English sections, by module, with an on-page PDF reader | Built and live for 4 modules. Content is in a private Supabase bucket, not in this repo | `src/app/(dashboard)/notes` |
| MCQ test by module (Beginner, Intermediate, Advanced): move back and forward, submit at any time, result screen with explanations | Built and live with 400 MCQs. Questions are in the database, not in this repo | `src/app/(dashboard)/mcq` |
| Video lectures by module (YouTube embeds) | Built: section is live, lectures are coming soon. Planned price ₹399, free during launch | `src/app/(dashboard)/videos` |
| Database tables, Row Level Security and storage rules | Built | `supabase/migrations` |
| Help, settings, privacy, terms pages | Built | `src/app/(dashboard)/help`, `settings`, `src/app/(public)/privacy`, `terms` |
| Password reset by email | Built | `src/app/(public)/forgot-password`, `reset-password` |
| Upload page for MCQs (Excel or CSV), YouTube videos and note PDFs, for the owner only | Built | `src/app/(admin)` |
| Admin dashboard (active users, most used modules) and Users page | Built | `src/app/(admin)/admin/(panel)` |
| Account deletion and password change by the learner | Built | `src/app/(dashboard)/settings` |
| Interview preparation: Beginner, Moderate, Advanced, a hands-on Practical set and Project. Each item is a direct question, then the interviewer's next question, in English and Hinglish. Practised in one sequence, and the page remembers where the learner stopped | Built. Questions are kept in the database, not in this repo | `src/app/(dashboard)/interview` |

| Founder support: email the founder | Built (link on the Help page and landing page). Book-a-call is Planned | `src/app/(dashboard)/help` |

The tutor, booking and demo admin screens were removed in December 2026.

**Live app:** [data247.co.in](https://data247.co.in)

### Screenshots

The images in [`screenshots/`](screenshots) are from the **v1.0 mobile app** (added 23 May 2026). They show the earlier product, not v3.0. v3.0 screens are in [`mockups/`](mockups) as 29 static HTML files (open them in a browser).

<p>
  <img src="screenshots/Landing_Page.png" width="23%" />
  <img src="screenshots/MCQ_Practice.png" width="23%" />
  <img src="screenshots/Flash_Card.png" width="23%" />
  <img src="screenshots/Salary_Calculator.png" width="23%" />
</p>

---

## Who built what

DATA247 has no team, co-founder or funding. Every role below is mine (May 2026 → now).

| Role | What I did | Evidence |
|---|---|---|
| Product management | Problem, scope, roadmap, versions, pivots | `docs/PRD_v3_0.md`, `docs/legacy/planning/` |
| User research | Tester feedback (v1), live surveys with coaching-class students and coaching institutes | `docs/CHANGELOG.md` |
| UX/UI design | Design system, 29 screen mockups | `docs/DESIGN_SYSTEM.md`, `mockups/` |
| Development | v1.0 mobile PWA (React + Supabase), v1.5 web app, v3.0 (Next.js + Supabase), using low-code and AI-assisted development tools | `src/` |
| Content and curriculum | 720+ MCQs, 48 notes in English and Hinglish, interview guides | `docs/legacy/DATA247_MVP_Document.pdf` |
| Testing and release | Play Store closed testing with 20 testers | `docs/CHANGELOG.md` |
| Security and compliance | Arranged the MobSF scan, privacy policy, terms, DPDP Act 2023 work | `security/` |
| Marketing and web presence | Own domain data247.co.in and landing page | `src/app/page.tsx` |
| Documentation | All docs in this repo | `docs/` |

## Tech stack (v3.0)

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Auth and database:** Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- **PDF reader:** pdfjs-dist
- **MCQ upload from Excel:** read-excel-file
- **Icons:** Material Symbols (font served from this site)
- **Hosting:** Vercel, Singapore region (`vercel.json`)
- Installed but not used yet: `lucide-react`, `@tanstack/react-table`, `dexie`

## Run it locally

Requirements: Node.js 20+ and a Supabase project (the free tier is fine).

```bash
git clone https://github.com/vijetarajput/data247_app.git
cd data247_app
npm install
cp .env.example .env.local   # then fill in the two values
npm run dev                  # http://localhost:3000
```

`.env.local` values:

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon (public) key |

### Set up Supabase

1. In the SQL Editor, run `supabase/migrations/20261222000000_learning_platform.sql`.
2. In Storage, upload the note folders (`SQL_Hindi`, `Python_Hindi`, `Excel`, `PowerBI`) to the private `notes` bucket.
3. Run `supabase/seed/notes.sql`. It lists the notes and publishes those whose PDF is uploaded.

4. Run `supabase/migrations/20261224000000_admin_and_account.sql`. To manage content, add an email to the `admin_emails` table from the Supabase dashboard before that email signs up. It becomes an admin once verified, and sees only `/admin`.

5. Run the remaining migrations in date order: `20261224120000_security_hardening.sql`, `20261224180000_interview_questions.sql`, `20261224190000_admin_users_and_activity.sql`, `20261224210000_interview_practice.sql`.

6. In Authentication > Emails, use `supabase/templates/recovery.html` as the body of the password reset email.

Google sign-in also needs the Google provider enabled in Supabase Auth.

## Repository map

```
src/                 v3.0 Next.js app
supabase/            Database tables, security rules and the notes list
mockups/             29 HTML screen mockups for v3.0 (October 2026)
docs/
  CHANGELOG.md       Honest version history, v1.0 → v3.0
  PRD_v3_0.md        v3.0 product requirements, with build status per feature
  ARCHITECTURE.md    Current architecture (as built)
  DESIGN_SYSTEM.md   Design tokens and layouts
  legacy/            Original v1/v2 planning sheets and the v1 MVP document (kept unchanged, as written at the time)
security/            v1.0 MobSF scan report + security notes (v1 and v3)
screenshots/         v1.0 mobile app screenshots
assets/              Logo and banner
```

## Roadmap (next steps)

1. Publish video lectures for each module, starting with SQL JOINs.
2. Add a book-a-call option for founder support.
3. Get the first real learners using notes → MCQ → interview → video, then measure what they use.

## Licence

Copyright © 2026 Vijetasingh Rajput. All rights reserved. The source is public for review only. See [LICENSE](LICENSE).

## Contact

- LinkedIn: [linkedin.com/in/viijetar](https://www.linkedin.com/in/viijetar/)
- Email: data247official@gmail.com
