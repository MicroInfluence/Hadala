# Hadala Nig Ltd — Corporate Website Upscale Brief

## 1. Transformation Overview
The rebuilt corporate digital platform for **Hadala Nig Ltd** (formerly *E.T.A Global Projects Ltd*) elevates the company from a basic informational page to an institutional, procurement-ready corporate headquarters built on Next.js 16, React 19, Tailwind CSS v4, and Cloudflare Workers + D1/SQLite.

## 2. Brand Identity Anchored to Existing Logo
- **Wordmark:** Custom vector SVG recreation of the existing double-outlined geometric **HADALA** wordmark (`#1B4353` outer contour, `#FFFFFF` inner halo, `#0E6B8A` petrol-teal fill) paired with a tracked `NIGERIA LIMITED` sub-label.
- **Color Palette:**
  - Deep Petrol Navy (headers, footer, hero depth): `#091E28`
  - Cerulean Petrol Teal (primary actions & highlights): `#0E6B8A`
  - Horizon Teal (accents on dark surfaces): `#2990B3`
  - Steel Teal (contours & labels): `#1B4353`
  - Mist / Crisp Surface: `#F5F8FA` / `#E3F2F7`
- **Typography:** `Plus Jakarta Sans` + `JetBrains Mono`

## 3. Website Architecture
- **Home (`/`):** Executive twilight hero, verified institutional client strip (`NPF`, `BCDA`, `AUDA-NEPAD`), Corporate Mandate & 4 Core Pillars, metrics strip, 3-division service matrix, verified contracts preview, procurement CTA band.
- **Company Profile (`/about`):** Heritage from *E.T.A Global Projects Ltd*, Vision statement, operating principles, dynamic corporate fact sheet, institutional clients.
- **Services Directory (`/services`) + 3 Dedicated Division Pages:**
  - `/services/vehicle-solutions` — Comprehensive Vehicle Solutions
  - `/services/general-consultancies` — General Consultancies
  - `/services/general-contracts` — General Contracting Services
- **Portfolio (`/projects`):** Filterable showcase clearly distinguishing **Verified Contracts** (`PRJ-01` NPF, `PRJ-02` BCDA Edo State, `PRJ-03` AUDA-NEPAD) from **Representative Capability Scopes** (`CAP-04`–`CAP-06`).
- **Standards & Governance (`/standards`):** Quality assurance, OEM fleet traceability, field HSE, and ethical business practices.
- **Contact & Tenders (`/contact`):** Multi-mode inquiry form (`Request Proposal`, `Tender / Pre-Qualification`, `Advisory Consultation`) issuing tracked `HDL-RFQ-YYYYMMDD-XXXX` reference codes.
- **Compliance Pages:** Privacy Policy (NDPA 2023), Terms of Use, Legal Notice (CAMA 2020).
- **Protected Admin Console (`/admin` / `admin.hadala.com.ng`):** Manage inquiries, add/verify projects, edit live company metadata (RC number, leadership profile, LinkedIn URL, contact details), and update admin passwords.

## 4. Security Posture
- Edge scanner probe blocking (`/.git`, `/.env`, `/.npmrc`, `/wp-*`, `*.sql`, `*.bak`, `*.zip` → `404`).
- 100% parameterized SQLite/D1 queries & strict Zod sanitization.
- Edge-safe database rate limiting across inquiry submission, admin login, and password change routes.
- HMAC-SHA256 form challenges (minimum fill time + single-use nonce) + honeypot + optional Cloudflare Turnstile verification.
- PBKDF2-SHA256 password hashing (100,000 iterations) & HMAC-SHA256 `HttpOnly` / `SameSite=Strict` admin sessions.
- Strict global CSP, HSTS (production), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.

## 5. Pre-Launch Checklist for Deployment
1. Replace `REPLACE_WITH_D1_DATABASE_ID` in `wrangler.jsonc` with your live Cloudflare D1 database ID and run `migrations/0001_init.sql`.
2. Provision Wrangler secrets: `SESSION_SECRET`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `RESEND_API_KEY`, and optionally `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET`.
3. Update `RC Number`, `Leadership Name/Title`, and `LinkedIn URL` directly from `/admin` once confirmed by Hadala management.
4. Deploy with `npm run cf:deploy` and bind `hadala.com.ng` + `admin.hadala.com.ng`.
