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
  'Delivery of Police SUVs & Hilux Utility Fleet',
  'The Nigeria Police Force (NPF)',
  'Vehicle Solutions',
  'vehicle-solutions',
  'Security & Institutional Fleet',
  'Nigeria',
  'Procurement, pre-delivery verification, and formal agency delivery of operational SUVs and 4x4 Hilux utility vehicles supporting institutional mobility and security operations.',
  'Operational SUVs & 4x4 Hilux fleet inspected, documented, and handed over',
  'Completed & Delivered',
  1,
  '/images/projects/npf-fleet-delivery.jpg',
  1,
  '2026-01-10T00:00:00.000Z'
),
(
  'bcda-borehole-edo',
  'PRJ-02',
  'Construction of Motorized Borehole Facility — Edo State',
  'Border Communities Development Agency (BCDA)',
  'General Contracts',
  'general-contracts',
  'Public Water Infrastructure',
  'Edo State',
  'Turnkey civil and mechanical execution of a motorized borehole water facility engineered to expand reliable clean-water access for host border communities in Edo State.',
  'Drilling, elevated storage tank tower, pipework reticulation & fetch station',
  'Completed & Commissioned',
  1,
  '/images/projects/bcda-borehole-edo.jpg',
  2,
  '2026-01-10T00:00:00.000Z'
),
(
  'auda-nepad-workshops',
  'PRJ-03',
  'Institutional Capacity-Building Workshops',
  'African Union Development Agency (AUDA-NEPAD)',
  'General Consultancies',
  'general-consultancies',
  'Multilateral Advisory & Training',
  'Nigeria',
  'Design coordination, logistical execution, and facilitation support for structured capacity-building workshops strengthening institutional delivery and stakeholder alignment.',
  'Workshop coordination, delegate materials, facilitation & executive reporting',
  'Completed',
  1,
  '/images/projects/auda-nepad-workshop.jpg',
  3,
  '2026-01-10T00:00:00.000Z'
),
(
  'mda-fleet-procurement-scope',
  'CAP-04',
  'MDA & Enterprise Fleet Procurement Program',
  'Public & Private Sector Mandate',
  'Vehicle Solutions',
  'vehicle-solutions',
  'Corporate & Government Mobility',
  '',
  'Scalable multi-vehicle sourcing and staged delivery framework for ministries, agencies, and enterprise groups requiring standardized utility and executive fleets.',
  'Specification alignment, OEM sourcing, fleet inspection & phased handover',
  'Representative Capability Scope',
  0,
  '/images/services/vehicle-solutions.jpg',
  4,
  '2026-01-10T00:00:00.000Z'
),
(
  'strategy-procurement-advisory-scope',
  'CAP-05',
  'Organizational Strategy & Procurement Advisory',
  'Institutional Advisory Mandate',
  'General Consultancies',
  'general-consultancies',
  'Management & Operations',
  '',
  'Comprehensive advisory engagement covering operational diagnostics, growth strategy formulation, process streamlining, and staff capability development.',
  'Diagnostic review, tailored strategy blueprint & executive training sessions',
  'Representative Capability Scope',
  0,
  '/images/services/general-consultancies.jpg',
  5,
  '2026-01-10T00:00:00.000Z'
),
(
  'community-water-civil-scope',
  'CAP-06',
  'Turnkey Community Civil & Water Infrastructure',
  'Development Program Mandate',
  'General Contracts',
  'general-contracts',
  'Public Works & Utilities',
  '',
  'End-to-end prime contracting model covering engineering mobilization, solar/motorized water infrastructure, general supplies, and quality-assured commissioning.',
  'Full mobilization, QA/QC field supervision, testing & asset handover',
  'Representative Capability Scope',
  0,
  '/images/services/general-contracts.jpg',
  6,
  '2026-01-10T00:00:00.000Z'
);
