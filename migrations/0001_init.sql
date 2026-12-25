CREATE TABLE IF NOT EXISTS rate_limits (
  rate_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS rfq_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference_code TEXT UNIQUE NOT NULL,
  request_mode TEXT NOT NULL DEFAULT 'rfq',
  tender_reference TEXT NOT NULL DEFAULT '',
  tender_deadline TEXT NOT NULL DEFAULT '',
  contact_name TEXT NOT NULL,
  organization_name TEXT NOT NULL DEFAULT '',
  client_type TEXT NOT NULL DEFAULT 'contact_inquiry',
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  service_slug TEXT NOT NULL,
  project_location TEXT NOT NULL DEFAULT '',
  estimated_timeline TEXT NOT NULL DEFAULT '',
  budget_band TEXT NOT NULL DEFAULT '',
  service_specs_json TEXT NOT NULL DEFAULT '{}',
  project_brief TEXT NOT NULL,
  client_ip_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  admin_notes TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  client TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  service_slug TEXT NOT NULL,
  sector TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  scope_summary TEXT NOT NULL,
  deliverables_highlight TEXT NOT NULL,
  status TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 0,
  image TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS site_settings (
  setting_key TEXT PRIMARY KEY,
  setting_value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO projects (
  id, code, title, client, category, service_slug, sector, location,
  scope_summary, deliverables_highlight, status, verified, image, sort_order, created_at
) VALUES
(
  'npf-fleet-delivery',
  'PRJ-01',
  'Delivery of Police SUVs and Hilux Fleet',
  'The Nigeria Police Force (NPF)',
  'Vehicle Solutions',
  'vehicle-solutions',
  'Security Fleet',
  'Nigeria',
  'Procurement, inspection, and delivery of operational Land Cruiser patrol pickups, SUVs, and 4x4 Hilux vehicles.',
  'Patrol pickups, SUVs, and 4x4 Hilux fleet inspected and delivered',
  'Completed and Delivered',
  1,
  '/images/gallery/hala-photo-car.png',
  1,
  '2026-01-10T00:00:00.000Z'
),
(
  'bcda-borehole-edo',
  'PRJ-02',
  'Motorized Borehole Facility, Edo State',
  'Border Communities Development Agency (BCDA)',
  'General Contracts',
  'general-contracts',
  'Water Infrastructure',
  'Edo State',
  'Construction of a motorized borehole facility expanding clean water access for border communities in Edo State.',
  'Drilling, elevated storage tower, pipework, and fetch station',
  'Completed and Commissioned',
  1,
  '/images/projects/bcda-borehole-edo.jpg',
  2,
  '2026-01-10T00:00:00.000Z'
),
(
  'auda-nepad-workshops',
  'PRJ-03',
  'Capacity-Building Workshops',
  'African Union Development Agency (AUDA-NEPAD)',
  'General Consultancies',
  'general-consultancies',
  'Advisory and Training',
  'Nigeria',
  'Coordination, logistics, and facilitation support for institutional capacity-building workshops.',
  'Workshop logistics, delegate materials, facilitation, and reporting',
  'Completed',
  1,
  '/images/projects/auda-nepad-workshop.jpg',
  3,
  '2026-01-10T00:00:00.000Z'
),
(
  'mda-fleet-procurement-scope',
  'CAP-04',
  'MDA and Enterprise Fleet Procurement',
  'Public and Private Sector',
  'Vehicle Solutions',
  'vehicle-solutions',
  'Mobility',
  '',
  'Multi-vehicle sourcing and staged delivery of Land Cruiser SUVs, Hiace vans, and Hilux pickups for institutional fleets.',
  'Specification alignment, sourcing, inspection, and phased handover',
  'Capability Scope',
  0,
  '/images/gallery/WA0018.jpg',
  4,
  '2026-01-10T00:00:00.000Z'
),
(
  'strategy-procurement-advisory-scope',
  'CAP-05',
  'Strategy and Procurement Advisory',
  'Institutional Advisory',
  'General Consultancies',
  'general-consultancies',
  'Management',
  '',
  'Operational diagnostics, growth strategy, process streamlining, and executive training.',
  'Diagnostic review, strategy blueprint, and training sessions',
  'Capability Scope',
  0,
  '/images/services/general-consultancies.jpg',
  5,
  '2026-01-10T00:00:00.000Z'
),
(
  'community-water-civil-scope',
  'CAP-06',
  'Community Water and Civil Works',
  'Development Programs',
  'General Contracts',
  'general-contracts',
  'Public Works',
  '',
  'Turnkey mobilization, solar and motorized water infrastructure, and general institutional supplies.',
  'Mobilization, field supervision, testing, and asset handover',
  'Capability Scope',
  0,
  '/images/services/general-contracts.jpg',
  6,
  '2026-01-10T00:00:00.000Z'
);
