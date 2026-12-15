# Architecture: DATA247

**Author:** Vijetasingh Rajput
**Last updated:** December 2026

This document describes what is actually in this repository today.

---

## Current architecture (built)

```
Browser (React 19 client components)
   │  Supabase JS client (anon key)
   ▼
Next.js 16 App Router  ── src/proxy.ts refreshes the Supabase session cookie on each request
   │
   ├─ (public)     /login, /onboarding, /forgot-password, /privacy, /terms
   ├─ (dashboard)  /dashboard, /learning/[subject]/[lesson], /practice, /interview-prep,
   │               /tutors/[id]/book, /bookings, /settings, /help
   ├─ admin        /admin/dashboard, /learners, /tutor-bookings, /settings
   └─ auth         /auth/callback (OAuth code exchange, then route by profile/admin)
   │
   ▼
Supabase: Auth (email + Google) and Postgres `users` table (learner profile from onboarding)
```

| Concern | How it works today | File(s) |
|---|---|---|
| Auth | Supabase Auth with `@supabase/ssr`. Browser and server clients are separate. | `src/lib/supabase/client.ts`, `server.ts` |
| Session refresh | Next.js 16 `proxy` (formerly middleware) calls `auth.getUser()` per request. | `src/proxy.ts` |
| Current user | React hook that wraps the Supabase session. | `src/lib/auth/use-current-user.ts` |
| Learner profile | Onboarding upserts into `users`. Types are in `database.types.ts`. | `src/app/(public)/onboarding/page.tsx` |
| Course content | Static TypeScript catalogue (demo). Same types will be kept when it moves to the database. | `src/lib/demo/courses.ts` |
| Progress | `localStorage`, keyed by user ID, exposed via `useSyncExternalStore`. | `src/lib/demo/progress.ts` |
| Admin gate | Client-side email check (temporary; see `security/SECURITY_NOTES.md`). | `src/app/admin/layout.tsx` |
| Styling | Tailwind CSS 4, tokens from `docs/DESIGN_SYSTEM.md`. | `src/app/globals.css` |

**Design decision:** demo data sits behind the same function signatures the real data layer will use (`getSubject`, `getLesson`, the progress hook). That lets the UI be built and tested now, and the backend swapped in later without page changes.

**Next steps:** SQL migrations with RLS in the repo, server-side admin role, content and progress in Supabase, then a public deploy.

---

## Dropped idea: in-browser SQL engine

An earlier draft of this document (3 October 2026) designed an in-browser SQL engine (DuckDB-Wasm in a Web Worker, a `/playground` route, virtualised result grid). It was never built, and in December 2026 I decided not to build it, so the product stays focused on the core learning loop. The old design is in git history.

---

## Copyright

© 2026 Vijetasingh Rajput. All rights reserved. See [LICENSE](../LICENSE).
