# DATA247: Security Notes

This file has two parts: the v1.0 mobile app scan (historical) and the current v3.0 web app.

# Part 1: v1.0 mobile app (June 2026, historical)

---

## Audit Details

| Field | Detail |
|---|---|
| Tool | MobSF v4.5.0 (Mobile Security Framework) |
| Run by | A cybersecurity professional (personal contact, paid engagement) |
| Date | June 8, 2026 |
| Score | 52 / 100 |
| File Scanned | DATA247.apk |
| Full Report | [security/DATA247_Security_Report.pdf](DATA247_Security_Report.pdf) |
| Applies to | v1.0 Android app (TWA). Discontinued; app withdrawn from Play Store |

---

## What Is Already Good ✅

These were confirmed secure at the time of the scan (June 2026):

- HTTPS enforced on all network connections — all data encrypted in transit
- No hardcoded passwords or API keys found in the codebase
- No malware detected
- Firebase endpoints secure and properly configured
- All 14 database tables protected with Row Level Security (Supabase)

---

## Issues Found and Current Status

| # | Issue | Severity | Status | Fixed In |
|---|---|---|---|---|
| 1 | App supports Android 6.0 (minSdkVersion=23) — old Android versions have unpatched vulnerabilities | 🔴 HIGH | ✅ Fixed | V1.0 |
| 2 | v1 signature scheme (Janus vulnerability) — old signing method allows APK tampering | 🟡 WARNING | ❌ Not fixed (app discontinued) | n/a |
| 3 | android:allowBackup=true — app data can be copied via USB | 🟡 WARNING | ❌ Not fixed (app discontinued) | n/a |
| 4 | DelegationService exported — accessible to any other app on device | 🟡 WARNING | ❌ Not fixed (app discontinued) | n/a |
| 5 | ProfileInstallReceiver permission not properly defined | 🟡 WARNING | ❌ Not fixed (app discontinued) | n/a |
| 6 | java.util.Random used — predictable random number generator | 🟡 WARNING | ❌ Not fixed (app discontinued) | n/a |
| 7 | Sensitive information written to Android logs | 🔵 INFO | ✅ Fixed | V1.0 |

---

## Fixed in V1.0

**Issue 1 — minSdkVersion updated**
Changed minSdkVersion from 23 to 29 in app/build.gradle — app now requires Android 10 minimum, eliminating exposure to hundreds of unpatched vulnerabilities present in Android 6.0–9.0.

**Issue 7 — Debug logging secured**
All Log.d and Log.e calls wrapped in BuildConfig.DEBUG check — sensitive information no longer written to Android logs in production builds.

---

## Not fixed (app discontinued)

The 5 warning-level issues below were planned for a later Android release. That release never happened because the Android app was discontinued, so they were **not fixed**. They are kept here as a record of what the scan found and what the fix would have been.

**Issue 2 — v1 Signing (Janus Vulnerability)**
Will disable v1 signing and enable v2/v3 signing only in build.gradle signingConfigs during V2.0 build process.

**Issue 3 — allowBackup**
Will set android:allowBackup="false" in AndroidManifest.xml to prevent USB data extraction.

**Issue 4 — DelegationService**
Will add android:exported="false" to DelegationService in AndroidManifest.xml to prevent other apps from sending commands to it.

**Issue 5 — ProfileInstallReceiver**
Will set android:exported="false" on ProfileInstallReceiver in AndroidManifest.xml.

**Issue 6 — SecureRandom**
Will replace java.util.Random with java.security.SecureRandom in J/b.java for cryptographically secure random number generation.

---

## v1.5 web version (July 2026, historical)

Measures described for the v1.5 web version (React + Supabase). That code is not in this repository, so these points cannot be verified from this repo:

- Row Level Security (RLS) on all Supabase tables — admin access restricted to the founder account
- PII (email, phone, UPI ID) protected via database view layer — not exposed in public queries
- Server-side functions for restricted operations — tutor photo upload, dropdown additions, email duplicate check — no direct client-side access to sensitive operations
- SECURITY DEFINER trigger EXECUTE permission revoked from anon and authenticated roles
- Booking-verified rating and review system — learners must confirm a session before rating or reviewing — prevents fake reviews
- Career Story Maker — photo processing entirely client-side — photo never uploaded to any server
- 7-day inactivity auto-logout on all authenticated sessions

---


---

# Part 2: v3.0 web app (this repository, December 2026)

## In place
- Supabase Auth (email + Google OAuth); sessions refreshed server-side in `src/proxy.ts`.
- Secrets are not committed: `.env*` files are git-ignored, and `.env.example` holds placeholders only.
- Only the Supabase **anon** key is used in the browser. No service-role key is in the code.
- Row Level Security on every table, in `supabase/migrations`. Learners read published content and only their own profile, progress and answers.
- Note PDFs are in a private bucket and open through links that expire after one hour.
- Admin rights come from the `admins` table. The server checks them on every admin page, and Row Level Security checks them again on every change. Admins see each user's name, email, join date, last sign-in and progress counts, and can delete a user, only through the functions in `20261224190000_admin_users_and_activity.sql`. Each function checks `admins` itself, and refuses to delete an admin account.
- Content-Security-Policy with a new nonce for each request (`src/proxy.ts`): injected scripts do not run, and pages can send data only to this site and Supabase. HTTPS-only, no framing and no content sniffing are set in `next.config.ts`.
- Learners can save only their own verified email in their profile, and text lengths are limited (`20261224120000_security_hardening.sql`).
- Learner activity is one row per learner, day, section and module. No one can read the table through the public API; the dashboard gets totals only.
- New tables and functions are closed to the public API until a migration opens them.

## Known gaps

| # | Gap | Risk | Plan |
|---|---|---|---|
| 1 | Admin login has no second step. | A leaked admin password is enough to change content, see users' names and emails, and delete users. | Add an authenticator-app code (TOTP) for admins. |
| 2 | Passwords are not checked against known leaks. | A learner may reuse a leaked password. | Needs the Supabase Pro plan. |
| 3 | Session cookies are readable by page scripts, as `@supabase/ssr` requires. | A script that runs on the page could take a session. | Reduced by the Content-Security-Policy. |

## Last review
24 December 2026, internal review with an AI assistant: code, database rules, repository history (no secret keys found by pattern search) and `npm audit` (0 known vulnerabilities). This was not an independent penetration test.

---

*Maintained by Vijetasingh Rajput.*
