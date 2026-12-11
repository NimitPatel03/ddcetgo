# DDCET GO — Security Audit Report

**Audit Date:** 11 December 2026  
**Scope:** `ddcetgo/client` (React + Vite), `ddcetgo/server` (Node.js + Express), and `ddcetgo/server/supabase` (PostgreSQL + RLS).

---

## 1. Checks Run

| Check | Tool / Method | Result |
| --- | --- | --- |
| Dependency vulnerabilities (client & server) | `npm audit` | 0 vulnerabilities in `client`; `zod <4.6.6` (GHSA-mrhx-c7xc-m3w5, high) found in `server` -> upgraded to `zod@^4.6.7`, re-audited at **0 vulnerabilities** |
| Unused dependencies | `npx depcheck` | 0 unused dependencies in `server`; 0 unused runtime dependencies in `client` (`autoprefixer`, `postcss`, `tailwindcss` used via `postcss.config.js`) |
| Static code & React Hooks lint | `eslint src` (`client` & `server`) | Passed with 0 errors and 0 warnings |
| Client production bundle leak scan | PowerShell `Select-String` on `client/dist` | 0 matches for Supabase URL/key or `.map` source maps |
| Working-tree secret scan | PowerShell `Select-String` across tracked/unignored files (excluding `server/.env`, `node_modules`, `dist`) | Caught 1 hardcoded Supabase project URL example in `README.md` -> replaced with placeholder `your-project-ref.supabase.co`; 0 remaining matches |
| Git history secret scan (`gitleaks` / `trufflehog`) | CLI availability check (`where.exe` & `Test-Path .git`) | Not applicable yet: `ddcetgo` has no `.git` repository yet, and `gitleaks` / `trufflehog` are not installed on this host |
| API security & validation tests | Live `fetch` against `http://localhost:5000` | Verified `x-powered-by` absent, CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, JSON 404 on unknown routes, `413` rejection above `10kb` payload, HTML stripping + validation errors (`400`), and honeypot silent drop (`201`) |
| Supabase direct `SELECT` & OpenAPI exposure check | `@supabase/supabase-js` & `/rest/v1/` probe | Failed DNS resolution (`ENOTFOUND`) from this host during this session; live Supabase verification must be completed after running the SQL migration |

---

## 2. Findings & Fixes Applied

1. **High-severity `zod` dependency vulnerability (`GHSA-mrhx-c7xc-m3w5`)**
   - **Fix:** Upgraded `zod` to `^4.6.7` in `server/package.json` (`npm audit` now reports `0 vulnerabilities`). Updated `express`, `helmet`, `cors`, `express-rate-limit`, `dotenv`, and `@supabase/supabase-js` to latest safe releases and fixed the `express-rate-limit` named-import deprecation warning.
2. **Hardcoded Supabase URL example in `README.md`**
   - **Fix:** Replaced the real project reference URL in deployment instructions with `https://your-project-ref.supabase.co`.
3. **XSS & Control-Character Sanitization**
   - **Fix:** Added explicit sanitization (`sanitizeText` in `server/src/utils/sanitize.js` and `sanitizeInput` in `client/src/utils/sanitize.js`) to strip HTML tags and ASCII control characters from `name`, `email`, `message`, and all `utm_*` fields before validation and Supabase insertion. Confirmed zero `dangerouslySetInnerHTML` usage anywhere in the client.
4. **Express & HTTP Security Headers Hardening**
   - **Fix:** Disabled `x-powered-by`; lowered JSON body limit from `16kb` to `10kb`; configured `helmet` with strict CSP (`default-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`, `form-action 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `HSTS` in production; added `Permissions-Policy: camera=(), microphone=(), geolocation=()`; enforced strict non-wildcard `CLIENT_ORIGIN` in production; added HTTP->HTTPS `301` redirect honoring `x-forwarded-proto` in production; and removed internal error stack/message leaks.
5. **Client Secret Isolation & Source Maps**
   - **Fix:** `client/.env.example` permits only `VITE_API_URL` and `VITE_SITE_URL`. Set `build.sourcemap: false` in `client/vite.config.js` and verified zero source maps or Supabase credentials appear in `client/dist`.
6. **Database Schema & RLS for UTM Fields**
   - **Fix:** Updated `server/supabase/schema.sql` and created `server/supabase/migrations/001_add_utm_columns.sql` so nullable `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` columns are enforced to `<= 200` characters under the existing insert-only RLS policy (still no `SELECT`, `UPDATE`, or `DELETE` policies).
7. **Unused Code & Assets Cleanup**
   - **Fix:** Removed `framer-motion`, `ThemeContext.jsx` (dark mode), `favicon.svg`, unused `client/public/logo.png`, and `console.log`/`console.error` calls.

---

## 3. Remaining Risks & Recommendations

1. **Publishable Key Direct Insert Bypass (Known Architectural Trade-off)**
   - The Supabase publishable/anon key is designed for client/public RLS access. Anyone who obtains your Supabase URL and publishable key could call Supabase's REST API directly (`POST /rest/v1/contact_messages`) and bypass the Express server's `express-rate-limit` (5 requests / 15 min), honeypot check, and HTML-tag stripping—though RLS still enforces length limits (`name` 1–100, `email` 3–254, `message` 1–2000, `utm_*` <= 200) and blocks `SELECT`/`UPDATE`/`DELETE`.
   - **Mitigation option:** If spam ever bypasses the API, remove the `anon` insert policy in Supabase and switch `server/.env` to a server-only **service role / secret key** (never exposed outside `server/.env`), so only your rate-limited Express API can insert rows.
2. **Pre-Commit & CI Git Secret Scanning**
   - Initialize Git (`git init`) when ready to push, ensure `.gitignore` ignores `.env` files before the first commit, and install/run `gitleaks` in CI so no credentials are ever committed to Git history.
3. **Remote Supabase Verification**
   - Because DNS resolution to the Supabase host failed from this environment during the audit (`ENOTFOUND`), verify in the Supabase Dashboard after running `schema.sql` / `001_add_utm_columns.sql` that:
     - `contact_messages` contains the new `utm_*` columns and RLS is enabled.
     - No unintended extra tables are exposed in the `public` schema.
     - A direct `SELECT *` with the publishable key returns `[]` (0 rows).
