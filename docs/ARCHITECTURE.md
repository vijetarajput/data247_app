# Architecture: DATA247

**Author:** Vijetasingh Rajput
**Last updated:** December 2026

This document describes what is actually in this repository today.

---

## Current architecture (built)

```
Browser
   │
   ▼
Vercel (Singapore)
   │
   ▼
Next.js 16 App Router  ── src/proxy.ts refreshes the Supabase session cookie and sets the Content-Security-Policy
   │
   ├─ (public)     /, /login, /onboarding, /forgot-password, /reset-password, /email-confirmed,
   │               /privacy, /terms
   ├─ (dashboard)  /dashboard, /notes/[module]/[id], /mcq/[module], /videos/[module],
   │               /interview, /settings, /help
   ├─ (admin)      /admin (dashboard), /admin/users, /admin/mcqs, /admin/videos, /admin/notes, and /admin/login with its own password reset
   └─ auth         /auth/callback (OAuth code exchange), /auth/home (admin, learner or onboarding)
   │
   ▼
Supabase: Auth, Postgres (Row Level Security) and a private Storage bucket for note PDFs
```

| Concern | How it works today | File(s) |
|---|---|---|
| Auth | Supabase Auth with `@supabase/ssr`. Learner pages check the session token on the server, without a call to Supabase. | `src/lib/supabase`, `src/lib/auth/require-user.ts` |
| Speed | The server runs in Singapore (`sin1`), next to the database. Fonts are served from this site. | `vercel.json`, `src/app/layout.tsx` |
| Modules | Fixed list: SQL, Python, Excel, Power BI. Slugs match the `module` column. | `src/lib/modules.ts` |
| Content | `notes`, `mcqs`, `video_lectures` and `interview_questions`. Learners can read published rows only. Managed on the owner-only `/admin` pages: Row Level Security lets only users in `admins` make changes. | `supabase/migrations` |
| Note files | Private bucket. The server creates a link that expires after one hour, and the page draws the PDF. | `src/app/(dashboard)/notes/[module]/[id]` |
| Progress | `note_progress` and `mcq_answers`. Each learner can access only their own rows. | `supabase/migrations` |
| Activity | `activity`: which sections and modules each learner opened on each day. Written by `record_activity`, read only as totals by `admin_dashboard`. | `src/app/(dashboard)/RecordActivity.tsx` |
| Learner profile | Onboarding upserts into `users`. | `src/app/(public)/onboarding/page.tsx` |
| Styling | Tailwind CSS 4, tokens from `docs/DESIGN_SYSTEM.md`. | `src/app/globals.css` |

**Note content is not in this repository**, because the repository is public.

---

## Dropped idea: in-browser SQL engine

An earlier draft of this document (3 October 2026) designed an in-browser SQL engine (DuckDB-Wasm in a Web Worker, a `/playground` route, virtualised result grid). It was never built, and in December 2026 I decided not to build it, so the product stays focused on the core learning loop. The old design is in git history.

---

## Copyright

© 2026 Vijetasingh Rajput. All rights reserved. See [LICENSE](../LICENSE).
