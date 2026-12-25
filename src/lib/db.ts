import {
  type D1DatabaseLike,
  resolveD1Database,
} from "./cloudflare-env.ts";
import type { RateLimitResult, RfqSubmissionRecord } from "./db-local.ts";
import { COMPANY, type CompanyProfileConfig } from "../config/company.ts";
import {
  REPRESENTATIVE_PROJECTS,
  type RepresentativeProject,
} from "../data/projects.ts";
import type { ServiceSlug } from "../data/services.ts";

export type { RateLimitResult, RfqSubmissionRecord };

export type InquiryStatus = "new" | "in_review" | "responded" | "archived";

export interface RfqInquiryRow {
  id: number;
  referenceCode: string;
  requestMode: string;
  tenderReference: string;
  contactName: string;
  organizationName: string;
  email: string;
  phone: string;
  serviceSlug: string;
  projectLocation: string;
  projectBrief: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface InquirySummaryCounts {
  total: number;
  new: number;
  in_review: number;
  responded: number;
  archived: number;
}

export interface AdminUserRow {
  id: number;
  email: string;
  fullName: string;
  role: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface DbHealthStatus {
  connected: boolean;
  engine: "d1" | "sqlite" | "unavailable";
  inquiryCount: number;
  projectCount: number;
  adminCount: number;
}

interface RawRfqDbRow {
  id: number;
  reference_code: string;
  request_mode: string;
  tender_reference: string;
  contact_name: string;
  organization_name: string;
  email: string;
  phone: string;
  service_slug: string;
  project_location: string;
  project_brief: string;
  status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

interface RawProjectDbRow {
  id: string;
  code: string;
  title: string;
  client: string;
  category: string;
  service_slug: string;
  sector: string;
  location: string;
  scope_summary: string;
  deliverables_highlight: string;
  status: string;
  verified: number;
  image: string;
  sort_order: number;
}

interface RawAdminDbRow {
  id: number;
  email: string;
  full_name: string;
  role: string;
  password_hash: string;
  created_at: string;
  updated_at: string;
}

const VALID_INQUIRY_STATUSES = new Set<string>([
  "new",
  "in_review",
  "responded",
  "archived",
]);

const EDITABLE_COMPANY_KEYS: (keyof CompanyProfileConfig)[] = [
  "legalName",
  "shortName",
  "formerName",
  "tagline",
  "vision",
  "email",
  "phonePrimary",
  "phoneSecondary",
  "address",
  "cityState",
  "officeHours",
  "rcNumber",
  "leadershipName",
  "leadershipTitle",
  "linkedinUrl",
];

function normalizeInquiryStatus(status: string | undefined): InquiryStatus {
  if (status && VALID_INQUIRY_STATUSES.has(status)) {
    return status as InquiryStatus;
  }
  return "new";
}

function mapRfqRow(row: RawRfqDbRow): RfqInquiryRow {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    requestMode: row.request_mode || "rfq",
    tenderReference: row.tender_reference ?? "",
    contactName: row.contact_name,
    organizationName: row.organization_name ?? "",
    email: row.email,
    phone: row.phone ?? "",
    serviceSlug: row.service_slug,
    projectLocation: row.project_location ?? "",
    projectBrief: row.project_brief,
    status: normalizeInquiryStatus(row.status),
    adminNotes: row.admin_notes ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at || row.created_at,
  };
}

function mapProjectRow(row: RawProjectDbRow): RepresentativeProject {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    client: row.client ?? "",
    category: row.category,
    serviceSlug: row.service_slug as ServiceSlug,
    sector: row.sector,
    location: row.location || undefined,
    scopeSummary: row.scope_summary,
    deliverablesHighlight: row.deliverables_highlight,
    status: row.status,
    verified: Boolean(row.verified),
    image: row.image,
  };
}

function mapAdminRow(row: RawAdminDbRow): AdminUserRow {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    passwordHash: row.password_hash,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function getActiveDb(
  dbOverride?: D1DatabaseLike
): Promise<{ db: D1DatabaseLike; engine: "d1" | "sqlite" } | null> {
  if (dbOverride) {
    return { db: dbOverride, engine: "sqlite" };
  }

  const d1 = await resolveD1Database();
  if (d1) {
    return { db: d1, engine: "d1" };
  }

  try {
    const local = await import("./db-local.ts");
    return { db: local.wrapSqliteAsD1(), engine: "sqlite" };
  } catch {
    return null;
  }
}

export async function checkRateLimitAsync(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  nowMs = Date.now(),
  dbOverride?: D1DatabaseLike
): Promise<RateLimitResult> {
  const active = await getActiveDb(dbOverride);
  if (!active) {
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  const { db } = active;
  const row = await db
    .prepare("SELECT count, reset_at FROM rate_limits WHERE rate_key = ?")
    .bind(key)
    .first<{ count: number; reset_at: number }>();

  if (!row || row.reset_at <= nowMs) {
    const nextReset = nowMs + windowMs;
    await db
      .prepare(
        `INSERT INTO rate_limits (rate_key, count, reset_at)
         VALUES (?, 1, ?)
         ON CONFLICT(rate_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
      )
      .bind(key, nextReset)
      .run();

    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (row.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - nowMs) / 1000)),
    };
  }

  const nextCount = row.count + 1;
  await db
    .prepare("UPDATE rate_limits SET count = ? WHERE rate_key = ?")
    .bind(nextCount, key)
    .run();

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextCount),
    retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - nowMs) / 1000)),
  };
}

export async function insertRfqSubmissionAsync(
  record: RfqSubmissionRecord,
  dbOverride?: D1DatabaseLike
): Promise<void> {
  const active = await getActiveDb(dbOverride);
  if (!active) return;

  await active.db
    .prepare(
      `INSERT INTO rfq_submissions (
        reference_code, request_mode, tender_reference, tender_deadline,
        contact_name, organization_name, client_type, email, phone,
        service_slug, project_location, estimated_timeline, budget_band,
        service_specs_json, project_brief, client_ip_hash, created_at,
        status, admin_notes, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?)`
    )
    .bind(
      record.referenceCode,
      record.requestMode,
      record.tenderReference,
      record.tenderDeadline,
      record.contactName,
      record.organizationName,
      record.clientType,
      record.email,
      record.phone,
      record.serviceSlug,
      record.projectLocation,
      record.estimatedTimeline,
      record.budgetBand,
      record.serviceSpecsJson,
      record.projectBrief,
      record.clientIpHash,
      record.createdAt,
      record.createdAt
    )
    .run();
}

export async function listRfqSubmissionsAsync(
  opts: { status?: string; search?: string; limit?: number } = {},
  dbOverride?: D1DatabaseLike
): Promise<{ inquiries: RfqInquiryRow[]; counts: InquirySummaryCounts }> {
  const active = await getActiveDb(dbOverride);
  const emptyCounts: InquirySummaryCounts = {
    total: 0,
    new: 0,
    in_review: 0,
    responded: 0,
    archived: 0,
  };
  if (!active) return { inquiries: [], counts: emptyCounts };

  const countRows = await active.db
    .prepare("SELECT status, COUNT(*) as cnt FROM rfq_submissions GROUP BY status")
    .all<{ status: string; cnt: number }>();

  const counts = { ...emptyCounts };
  for (const row of countRows.results) {
    const normalized = normalizeInquiryStatus(row.status);
    const n = Number(row.cnt) || 0;
    counts[normalized] += n;
    counts.total += n;
  }

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (opts.status && VALID_INQUIRY_STATUSES.has(opts.status)) {
    conditions.push("status = ?");
    params.push(opts.status);
  }
  if (opts.search && opts.search.trim().length > 0) {
    const term = `%${opts.search.trim().toLowerCase()}%`;
    conditions.push(
      "(LOWER(reference_code) LIKE ? OR LOWER(contact_name) LIKE ? OR LOWER(organization_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(project_brief) LIKE ?)"
    );
    params.push(term, term, term, term, term);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.min(200, Math.max(1, opts.limit ?? 100));
  params.push(limit);

  const query = `
    SELECT id, reference_code, request_mode, tender_reference, contact_name,
           organization_name, email, phone, service_slug, project_location,
           project_brief, status, admin_notes, created_at, updated_at
    FROM rfq_submissions
    ${where}
    ORDER BY id DESC
    LIMIT ?
  `;

  const result = await active.db
    .prepare(query)
    .bind(...params)
    .all<RawRfqDbRow>();

  return {
    inquiries: result.results.map(mapRfqRow),
    counts,
  };
}

export async function updateRfqSubmissionAsync(
  referenceCode: string,
  patch: { status?: InquiryStatus; adminNotes?: string },
  dbOverride?: D1DatabaseLike
): Promise<RfqInquiryRow | null> {
  const active = await getActiveDb(dbOverride);
  if (!active) return null;

  const existing = await active.db
    .prepare(
      `SELECT id, reference_code, request_mode, tender_reference, contact_name,
              organization_name, email, phone, service_slug, project_location,
              project_brief, status, admin_notes, created_at, updated_at
       FROM rfq_submissions WHERE reference_code = ?`
    )
    .bind(referenceCode)
    .first<RawRfqDbRow>();

  if (!existing) return null;

  const nextStatus = patch.status ?? normalizeInquiryStatus(existing.status);
  const nextNotes =
    patch.adminNotes !== undefined ? patch.adminNotes : existing.admin_notes;
  const updatedAt = new Date().toISOString();

  await active.db
    .prepare(
      `UPDATE rfq_submissions
       SET status = ?, admin_notes = ?, updated_at = ?
       WHERE reference_code = ?`
    )
    .bind(nextStatus, nextNotes, updatedAt, referenceCode)
    .run();

  return mapRfqRow({
    ...existing,
    status: nextStatus,
    admin_notes: nextNotes,
    updated_at: updatedAt,
  });
}

export async function deleteRfqSubmissionAsync(
  referenceCode: string,
  dbOverride?: D1DatabaseLike
): Promise<boolean> {
  const active = await getActiveDb(dbOverride);
  if (!active) return false;

  const existing = await active.db
    .prepare("SELECT id FROM rfq_submissions WHERE reference_code = ?")
    .bind(referenceCode)
    .first<{ id: number }>();
  if (!existing) return false;

  await active.db
    .prepare("DELETE FROM rfq_submissions WHERE reference_code = ?")
    .bind(referenceCode)
    .run();
  return true;
}

export async function countAdminUsersAsync(
  dbOverride?: D1DatabaseLike
): Promise<number> {
  const active = await getActiveDb(dbOverride);
  if (!active) return 0;

  const row = await active.db
    .prepare("SELECT COUNT(*) as cnt FROM admin_users")
    .first<{ cnt: number }>();
  return Number(row?.cnt ?? 0);
}

export async function findAdminUserByEmailAsync(
  email: string,
  dbOverride?: D1DatabaseLike
): Promise<AdminUserRow | null> {
  const active = await getActiveDb(dbOverride);
  if (!active) return null;

  const row = await active.db
    .prepare(
      `SELECT id, email, full_name, role, password_hash, created_at, updated_at
       FROM admin_users WHERE LOWER(email) = LOWER(?)`
    )
    .bind(email)
    .first<RawAdminDbRow>();
  return row ? mapAdminRow(row) : null;
}

export async function createAdminUserAsync(
  input: { email: string; fullName: string; role?: string; passwordHash: string },
  dbOverride?: D1DatabaseLike
): Promise<AdminUserRow | null> {
  const active = await getActiveDb(dbOverride);
  if (!active) return null;

  const now = new Date().toISOString();
  await active.db
    .prepare(
      `INSERT INTO admin_users (email, full_name, role, password_hash, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(
      input.email.toLowerCase(),
      input.fullName,
      input.role ?? "admin",
      input.passwordHash,
      now,
      now
    )
    .run();

  return findAdminUserByEmailAsync(input.email, dbOverride);
}

export async function updateAdminPasswordAsync(
  userId: number,
  newPasswordHash: string,
  dbOverride?: D1DatabaseLike
): Promise<boolean> {
  const active = await getActiveDb(dbOverride);
  if (!active) return false;

  const now = new Date().toISOString();
  await active.db
    .prepare(
      "UPDATE admin_users SET password_hash = ?, updated_at = ? WHERE id = ?"
    )
    .bind(newPasswordHash, now, userId)
    .run();
  return true;
}

export async function listProjectsAsync(
  dbOverride?: D1DatabaseLike
): Promise<RepresentativeProject[]> {
  const active = await getActiveDb(dbOverride);
  if (!active) return REPRESENTATIVE_PROJECTS;

  try {
    const result = await active.db
      .prepare(
        `SELECT id, code, title, client, category, service_slug, sector, location,
                scope_summary, deliverables_highlight, status, verified, image, sort_order
         FROM projects
         ORDER BY sort_order ASC, created_at DESC`
      )
      .all<RawProjectDbRow>();

    if (result.results.length === 0) return REPRESENTATIVE_PROJECTS;
    return result.results.map(mapProjectRow);
  } catch {
    return REPRESENTATIVE_PROJECTS;
  }
}

export async function createProjectAsync(
  project: RepresentativeProject & { sortOrder?: number },
  dbOverride?: D1DatabaseLike
): Promise<RepresentativeProject | null> {
  const active = await getActiveDb(dbOverride);
  if (!active) return null;

  const now = new Date().toISOString();
  await active.db
    .prepare(
      `INSERT INTO projects (
        id, code, title, client, category, service_slug, sector, location,
        scope_summary, deliverables_highlight, status, verified, image, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      project.id,
      project.code,
      project.title,
      project.client,
      project.category,
      project.serviceSlug,
      project.sector,
      project.location ?? "",
      project.scopeSummary,
      project.deliverablesHighlight,
      project.status,
      project.verified ? 1 : 0,
      project.image,
      project.sortOrder ?? 100,
      now
    )
    .run();

  return project;
}

export async function updateProjectAsync(
  id: string,
  patch: Partial<Omit<RepresentativeProject, "id">>,
  dbOverride?: D1DatabaseLike
): Promise<RepresentativeProject | null> {
  const active = await getActiveDb(dbOverride);
  if (!active) return null;

  const existing = await active.db
    .prepare(
      `SELECT id, code, title, client, category, service_slug, sector, location,
              scope_summary, deliverables_highlight, status, verified, image, sort_order
       FROM projects WHERE id = ?`
    )
    .bind(id)
    .first<RawProjectDbRow>();

  if (!existing) return null;

  const merged: RepresentativeProject = {
    id: existing.id,
    code: patch.code ?? existing.code,
    title: patch.title ?? existing.title,
    client: patch.client !== undefined ? patch.client : existing.client,
    category: patch.category ?? existing.category,
    serviceSlug: patch.serviceSlug ?? (existing.service_slug as ServiceSlug),
    sector: patch.sector ?? existing.sector,
    location:
      patch.location !== undefined ? patch.location : existing.location || undefined,
    scopeSummary: patch.scopeSummary ?? existing.scope_summary,
    deliverablesHighlight:
      patch.deliverablesHighlight ?? existing.deliverables_highlight,
    status: patch.status ?? existing.status,
    verified:
      patch.verified !== undefined ? patch.verified : Boolean(existing.verified),
    image: patch.image ?? existing.image,
  };

  await active.db
    .prepare(
      `UPDATE projects
       SET code = ?, title = ?, client = ?, category = ?, service_slug = ?,
           sector = ?, location = ?, scope_summary = ?, deliverables_highlight = ?,
           status = ?, verified = ?, image = ?
       WHERE id = ?`
    )
    .bind(
      merged.code,
      merged.title,
      merged.client,
      merged.category,
      merged.serviceSlug,
      merged.sector,
      merged.location ?? "",
      merged.scopeSummary,
      merged.deliverablesHighlight,
      merged.status,
      merged.verified ? 1 : 0,
      merged.image,
      id
    )
    .run();

  return merged;
}

export async function deleteProjectAsync(
  id: string,
  dbOverride?: D1DatabaseLike
): Promise<boolean> {
  const active = await getActiveDb(dbOverride);
  if (!active) return false;

  const existing = await active.db
    .prepare("SELECT id FROM projects WHERE id = ?")
    .bind(id)
    .first<{ id: string }>();
  if (!existing) return false;

  await active.db.prepare("DELETE FROM projects WHERE id = ?").bind(id).run();
  return true;
}

export async function getCompanySettingsAsync(
  dbOverride?: D1DatabaseLike
): Promise<CompanyProfileConfig> {
  const active = await getActiveDb(dbOverride);
  if (!active) return COMPANY;

  try {
    const result = await active.db
      .prepare("SELECT setting_key, setting_value FROM site_settings")
      .all<{ setting_key: string; setting_value: string }>();

    const merged: CompanyProfileConfig = { ...COMPANY };
    const allowed = new Set<string>(EDITABLE_COMPANY_KEYS);

    for (const row of result.results) {
      if (allowed.has(row.setting_key)) {
        const key = row.setting_key as keyof CompanyProfileConfig;
        merged[key] = row.setting_value;
      }
    }
    return merged;
  } catch {
    return COMPANY;
  }
}

export async function saveCompanySettingsAsync(
  patch: Partial<CompanyProfileConfig>,
  dbOverride?: D1DatabaseLike
): Promise<CompanyProfileConfig> {
  const active = await getActiveDb(dbOverride);
  if (!active) return { ...COMPANY, ...patch };

  const now = new Date().toISOString();
  for (const key of EDITABLE_COMPANY_KEYS) {
    const value = patch[key];
    if (typeof value === "string") {
      await active.db
        .prepare(
          `INSERT INTO site_settings (setting_key, setting_value, updated_at)
           VALUES (?, ?, ?)
           ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = excluded.updated_at`
        )
        .bind(key, value, now)
        .run();
    }
  }

  return getCompanySettingsAsync(dbOverride);
}

export async function getDbHealthStatusAsync(
  dbOverride?: D1DatabaseLike
): Promise<DbHealthStatus> {
  const active = await getActiveDb(dbOverride);
  if (!active) {
    return {
      connected: false,
      engine: "unavailable",
      inquiryCount: 0,
      projectCount: 0,
      adminCount: 0,
    };
  }

  const [inquiries, projects, admins] = await Promise.all([
    active.db
      .prepare("SELECT COUNT(*) as cnt FROM rfq_submissions")
      .first<{ cnt: number }>(),
    active.db
      .prepare("SELECT COUNT(*) as cnt FROM projects")
      .first<{ cnt: number }>(),
    active.db
      .prepare("SELECT COUNT(*) as cnt FROM admin_users")
      .first<{ cnt: number }>(),
  ]);

  return {
    connected: true,
    engine: active.engine,
    inquiryCount: Number(inquiries?.cnt ?? 0),
    projectCount: Number(projects?.cnt ?? 0),
    adminCount: Number(admins?.cnt ?? 0),
  };
}
