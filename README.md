# DDCET GO — Website & Contact API

Official promotional website for **DDCET GO** (by **O'Clock Technologies**), an Android mock test preparation app for the Diploma to Degree entrance test (DDCET).

## Project Structure

```text
ddcetgo/
├── client/                  # React + Vite + Tailwind CSS + React Router frontend
│   ├── public/              # logo.webp, favicons, og-image.png, images/*.webp, llms.txt, robots.txt, sitemap.xml
│   └── src/
│       ├── config.js        # Central pricing, launch date, LAST_UPDATED, Play Store URL, FAQ, and feature copy
│       ├── components/      # Shared UI (Navbar, Footer, PlayStoreButton, PhoneMockup, ReportMockups, SeoHead)
│       ├── utils/           # Input sanitization and UTM sessionStorage tracking
│       └── pages/           # Home, Features, Contact, PrivacyPolicy, TermsAndConditions, NotFound
├── server/                  # Node.js + Express + Supabase API
│   ├── supabase/
│   │   ├── schema.sql       # Full table + strict insert-only RLS policy (including UTM columns)
│   │   └── migrations/      # Incremental SQL migrations (001_add_utm_columns.sql)
│   └── src/
│       ├── config/          # Fail-fast environment loading & Supabase client
│       ├── middleware/      # Rate limiters & generic error handlers
│       ├── routes/          # /api/health and /api/contact
│       ├── utils/           # Server-side HTML/control-char sanitizer
│       └── validation/      # Zod request schema (contact + nullable UTM fields)
├── SECURITY_AUDIT.md        # Security verification report and remaining risks
└── README.md
```

---

## 1. Prerequisites

- **Node.js** 18+ (tested with v22.20.0) and **npm** 9+
- A **Supabase** project

---

## 2. Supabase Database Setup & Migrations

### Fresh Setup

1. Open your project in the Supabase Dashboard.
2. Go to **SQL Editor** in the left sidebar and click **New query**.
3. Copy and paste the contents of `server/supabase/schema.sql` and click **Run**.

This creates `public.contact_messages` (including nullable `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` columns) with **Row Level Security (RLS)** enabled and an **insert-only** policy for `anon` and `authenticated` roles. There are intentionally **no** `SELECT`, `UPDATE`, or `DELETE` policies, so stored messages cannot be read through the public API.

### Upgrading an Existing `contact_messages` Table

If you already created `public.contact_messages` earlier, run `server/supabase/migrations/001_add_utm_columns.sql` in the **SQL Editor** to add the nullable UTM columns and recreate the insert policy safely.

### Viewing Contact Messages

1. Open your Supabase Dashboard.
2. Go to **Table Editor** in the left sidebar.
3. Select the `contact_messages` table to read incoming messages (`name`, `email`, `message`, `utm_*`, `created_at`).

---

## 3. Environment Variables

### Backend (`server/.env`)

Copy `server/.env.example` to `server/.env` and fill in your credentials:

```env
NODE_ENV=development
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_KEY=your_supabase_publishable_or_anon_key
```

- `NODE_ENV`: Set to `production` when deployed (enforces strict `CLIENT_ORIGIN` allowlist, HSTS, and HTTPS redirect).
- `PORT`: Port for the Express server (default `5000`).
- `CLIENT_ORIGIN`: Allowed frontend origin(s) for CORS (comma-separated if multiple, e.g., `https://ddcetgo.com,https://www.ddcetgo.com`). Wildcards (`*`) are rejected in production.
- `SUPABASE_URL` & `SUPABASE_KEY`: Found in **Supabase Dashboard -> Project Settings -> API**.

### Frontend (`client/.env`)

Copy `client/.env.example` to `client/.env` if customizing local/production URLs:

```env
VITE_API_URL=http://localhost:5000
VITE_SITE_URL=https://ddcetgo.com
```

- `VITE_API_URL`: Backend API origin (defaults to `http://localhost:5000` in local dev).
- `VITE_SITE_URL`: Canonical site origin used for `<link rel="canonical">` and Open Graph URLs.

---

## 4. Local Setup & Running Together

Install dependencies and run lint/build checks:

```bash
# Terminal 1 — install, lint, & start backend
cd ddcetgo/server
npm install
npm run lint
npm run dev
```

```bash
# Terminal 2 — install, lint, & start frontend
cd ddcetgo/client
npm install
npm run lint
npm run dev
```

> **Windows PowerShell tip:** If PowerShell blocks `npm.ps1`, run `npm.cmd` (e.g. `npm.cmd run dev`).

Once both are running:
- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:5000/api/health`

---

## 5. Branding, Contact Info, Legal & Launch Day Setup

### Logo, Favicons & Social Preview

- Compressed WebP logo: `ddcetgo/client/public/logo.webp`
- Favicons & Apple Touch Icon: `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`
- Social sharing image (`1200x630`): `ddcetgo/client/public/og-image.png`
- App screenshots (cropped WebP, `360x707`–`711`): `ddcetgo/client/public/images/{home,exams,result,help}.webp`, previewed in `<PhoneMockup />` (`Dashboard`, `Exams`, `Reports`, `Support` tabs) and the Home gallery

### Contact Info, Pricing & Last Updated Date

All centralized in `client/src/config.js`:
- `COMPANY_INFO`: `O'Clock Technologies`, `ddcetgo@gmail.com`, `+91 9081908466`, `Rajkot, Gujarat, India`
- `PRICING`: First test free, then one-time `₹799` unlock
- `LAST_UPDATED`: Displayed in the footer, Privacy Policy, and Terms & Conditions

> **Legal Notice:** The Privacy Policy (`/privacy-policy`) and Terms & Conditions (`/terms-and-conditions`) pages contain draft text tailored to this site's contact form and app pricing. Have a qualified legal professional review them before public launch.

### Setting `PLAY_STORE_URL` on Launch Day (15 December 2026)

1. Open `client/src/config.js`.
2. Set `PLAY_STORE_URL` to your live Google Play listing URL:

   ```js
   export const PLAY_STORE_URL =
     "https://play.google.com/store/apps/details?id=your.package.name";
   ```

3. Rebuild and redeploy the frontend. `<PlayStoreButton />` automatically switches from `"Coming Soon on Google Play - 15 Dec"` (with live countdown) to `"Get it on Google Play"`, appends captured session UTM parameters via Google Play's `referrer` query parameter, hides the countdown, and displays a scannable QR code on desktop.

---

## 6. Production Build, HTTPS & Deployment

### Build Frontend Locally

```bash
cd ddcetgo/client
npm run build
```

Source maps are disabled in `client/vite.config.js` (`build.sourcemap: false`).

### Deploy Client on Vercel or Netlify

#### Vercel (`client/vercel.json` included)
1. Import the repository in Vercel and set **Root Directory** to `client`.
2. Build Command: `npm run build` | Output Directory: `dist`
3. Add environment variables:
   - `VITE_API_URL` = `https://api.your-domain.com`
   - `VITE_SITE_URL` = `https://your-domain.com`
4. Vercel automatically serves HTTPS and redirects HTTP to HTTPS.

#### Netlify (`client/public/_redirects` included)
1. Connect your repository with **Base directory** = `client`, Build command = `npm run build`, Publish directory = `dist`.
2. Add `VITE_API_URL` and `VITE_SITE_URL` in Site settings -> Environment variables.
3. Enable **HTTPS / Force TLS** under Domain management.

### Deploy Server on Render or Railway

1. Create a Web Service with **Root Directory** = `server`.
2. Build Command: `npm install` | Start Command: `npm start`
3. Configure environment variables:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform-injected port)
   - `CLIENT_ORIGIN=https://your-frontend-domain.com`
   - `SUPABASE_URL=https://your-project-ref.supabase.co`
   - `SUPABASE_KEY=<your-supabase-publishable-key>`
4. **HTTPS & Proxy Settings**: Render and Railway terminate TLS at their proxy and forward `X-Forwarded-Proto`. The server enables `trust proxy = 1`, redirects `x-forwarded-proto: http` requests to HTTPS (`301`), and emits `Strict-Transport-Security` (HSTS), strict CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` headers in production.

---

## 7. Uploading via the GitHub Website

GitHub's browser uploader ignores `.gitignore`, so **never** drag `server/.env`, `client/.env`, `node_modules/`, or `client/dist/` into GitHub.

1. Make a temporary copy of `ddcetgo` (e.g. `ddcetgo-upload` on your Desktop).
2. Inside the temporary copy, delete:
   - `client/node_modules`, `server/node_modules`, `client/dist`
   - `server/.env` (and `client/.env` if present)
   - Optional raw root files (`home.jpeg`, `exams.jpeg`, `result.jpeg`, `help.jpeg`, `logo.png`)—compressed assets are already inside `client/public/`
3. On GitHub.com, create a new repository (leave it empty—do not initialize with README) -> click **uploading an existing file** -> drag the contents inside `ddcetgo-upload` (`client/`, `server/`, `.gitignore`, `README.md`, `SECURITY_AUDIT.md`) -> **Commit changes**.
4. Delete the temporary `ddcetgo-upload` folder once uploaded.

