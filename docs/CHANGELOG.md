# Changelog: DATA247

This is the real history of DATA247, including the versions that did not work out.
Status labels: **Built** (in code), **Prototype** (UI exists, demo/static data), **Planned** (not built), **Paused**, **Discontinued**, **Dropped**.

> **Correction note (December 2026):** an earlier version of this file (written 3 October 2026) described v2.0/v2.5 features, such as a DuckDB-Wasm engine, Web Workers, zero-copy data transfer and a 60 FPS virtual grid, and a v1.5 Play Store production release, as if they had shipped. They had not, and the in-browser SQL engine has since been dropped (December 2026). This version corrects the record. The earlier text is still in git history.

---

## [Unreleased]: v3.0 web app (October 2026 → now)

Rebuilt from scratch in this repository. This is the first version whose code is public here.

### Built
- Next.js 16 App Router project with React 19, TypeScript and Tailwind CSS 4 (4 Oct 2026)
- Dark landing page, login, onboarding, dashboard (7 Oct 2026)
- Supabase Auth: email and Google sign-in, OAuth callback, server-side session refresh
- 3-step onboarding that saves the learner profile to the Supabase `users` table
- Help, settings, privacy and terms pages (22 Nov 2026)

- Notes, MCQ practice and video lecture sections by module, on Supabase with Row Level Security (22 Dec 2026)
- Notes in Hindi and English sections, with progress saved per learner (22 Dec 2026)
- Password reset by email, and full privacy and terms pages (23 Dec 2026)
- 29 HTML mockups of the original v3.0 screens (`mockups/`, 7 Oct 2026)

### Finishing the app (24 December 2026)
- Owner-only page to upload MCQs from Excel, add YouTube lectures and add or replace note PDFs
- Admins have their own login page, password reset and home page, and a small Admin link is in the footer
- “Log out” is on every learner page, in the sidebar on laptops and the top bar on phones, and it opens the landing page
- New learners see a clear “Email confirmed” page after opening the link in the sign-up email
- MCQ test for each module: move back and forward, submit at any time, and see every question as correct, wrong or not answered. A refresh keeps the answers
- Admin dashboard with active users over 7 and 30 days and the most used modules and sections, and a Users page with search and delete. Each admin tab fits the screen and scrolls inside
- Learners can delete their account and change their password in Settings
- Clear pages for wrong links and errors, security headers, and a picture for shared links
- Interview preparation page: Beginner, Moderate, Advanced, a hands-on Practical set and Project, each with a direct question and then the interviewer's next question, in English and Hinglish
- Interview questions run in one sequence (SQL, Python, Excel, Power BI), with 100 questions each in Beginner, Moderate, Advanced and Practical
- Interview, note and MCQ test pages keep the top part fixed and scroll inside their own box; Project questions show guidance and sample answers to read

### New look (23 December 2026)
- White and blue throughout; red only for wrong answers and errors
- Landing page with three questions that visitors can answer before joining
- Dashboard shows the next note to read, progress by module and the last 7 days
- Bottom tabs on phones, a list of notes beside the reader, and topics to revise after an MCQ round
- Finishing pass: one set of corner sizes, spacing and button states, fewer decorative icons, simpler headings

### Faster pages (23 December 2026)
- The server now runs in Singapore, next to the database
- Hindi and English switch at once on the Notes page
- Fewer calls to Supabase for each click, a loading screen, and a much smaller icon font

### Removed (22 December 2026)
- Tutor, booking and demo admin screens, demo course content, and the placeholder interview prep screens

### Planned
Scope is now four things: **notes, MCQ tests, interview Q&A and video lectures**.
- MCQ questions and video lectures for each module
- Founder support for learners who need help: book a call or email the founder
- Public deployment

### Dropped (December 2026)
- In-browser SQL playground (DuckDB-Wasm), programmatic SEO pages, resume reviewer, career story maker, community video-review wall, and the tutor marketplace (the tutor/booking prototype screens have been removed). Dropped to keep the product focused on the four core features.

---

## v2.0 / v2.5: research and re-planning (August–September 2026)

**No code was written in this period.** I used it for research and re-planning:
- Ran live surveys with coaching-class students, and a survey of coaching institutes. <!-- TODO(Vijeta): add summary / link to results -->
- Considered an in-browser SQL engine (WebAssembly). Never built; dropped in December 2026.
- Decided to rebuild on a new stack rather than keep extending v1.
- The resulting v3.0 requirements, architecture and design-system documents were written on 3 Oct 2026 (`docs/`).

---

## v1.5: web-first version and tutor marketplace (July 2026): Paused

- **Why:** feedback from v1.0 testers was that taking test series and reading notes is more comfortable on a PC than on a phone. So I moved from the mobile app to a web app.
- Designed a tutor-booking marketplace (30-minute paid sessions), an ATS-style resume reviewer and a career story-card maker.
- **Outcome:** development paused before a public launch, so I could first run live surveys with coaching-class students and validate what to build. The code for this version is not in this repository.

---

## v1.0: mobile app (April–June 2026): Discontinued

- Mobile-first Progressive Web App packaged for Android with a Trusted Web Activity (package `app.data247.prep`). Built on React and Supabase (PostgreSQL with Row Level Security), using low-code and AI-assisted development tools.
- Content I wrote myself: 720+ MCQs across 12 modules and 3 difficulty levels, 48 study notes in English and Hinglish, and HR/Technical/Behavioural/Managerial interview guides.
- Features: MCQ practice, flashcards, a 5-question Morning Drill with streaks, a Job-Ready quiz, a salary calculator, a 12-week roadmap, bookmarks, referrals and a founder-only admin panel.
- Security: paid a cybersecurity professional (a personal contact) to run a MobSF v4.5.0 static scan on the APK (8 June 2026). Score 52/100, with 1 high, 5 warning and 2 info findings. Two were fixed; see `security/SECURITY_NOTES.md`.
- Compliance: privacy policy, terms and an account-deletion flow written with India's DPDP Act 2023 in mind.
- **Feedback:** testers found long test series and notes hard to use on a phone.
- **Outcome:** reached Google Play closed testing with 20 testers. It was never released to production, and I later withdrew the app from the Play Store. A web build of it is still online. <!-- TODO(Vijeta): add URL --> The code for this version is not in this repository; screenshots are in `screenshots/`.

---

## Planning (April–May 2026)

- Market research and competitor review (InterviewBit, GeeksforGeeks, Adda247).
- Product plan, version roadmap, development record and pricing plan. These spreadsheets are kept unchanged in `docs/legacy/planning/`, as written at the time.

---

## Lessons learned

1. **Listen to how learners actually study.** Tester feedback (tests and notes are easier on a PC) changed the platform from mobile to web.
2. **Validate before packaging.** Play Store packaging, store compliance and security hardening took effort before I knew whether learners wanted the product.
3. **Core loop first.** v1.5 tried to add a marketplace and tools at once so I paused to survey real students before building further. v3.0 builds the learning flow first, in small steps.
4. **Keep the record honest.** Docs now separate what is built from what is planned.

---

*Maintained by Vijetasingh Rajput.*
