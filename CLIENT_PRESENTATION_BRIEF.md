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
- **Company Profile (`/about`):** Heritage from *E.T.A Global Projects Ltd*, Vision statement, operating principles, Board of Directors preview, dynamic corporate fact sheet, institutional clients.
- **Board & Leadership (`/leadership`):** Verified executive leadership extracted from `hadala.com.ng` — **Trust Aigbogun** (Managing Director), **Gift Aigbogun** (Director), and **Mohammed Nafisat Hassana** (Director) — plus institutional governance oversight.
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

## 5. Cloudflare Workers Git Deployment Settings
- **Build command:** `npm run cf:build`
- **Deploy command:** `npx wrangler deploy`
- **Required secret (Dashboard / Wrangler):** `SESSION_SECRET` (random 32-byte hex).
- **Optional secrets:** `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`.
- **Optional D1 database binding:** Bind a Cloudflare D1 database named `DB` in Worker Settings (and run `migrations/0001_init.sql`) to enable persistent inquiries, admin edits, and live settings. Without `DB` bound, the site cleanly serves static verified defaults (`COMPANY` and `REPRESENTATIVE_PROJECTS`).
