import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { D1DatabaseLike, D1PreparedStatementLike } from "./cloudflare-env.ts";
import { REPRESENTATIVE_PROJECTS } from "../data/projects.ts";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RfqSubmissionRecord {
  referenceCode: string;
  requestMode: string;
  tenderReference: string;
  tenderDeadline: string;
  contactName: string;
  organizationName: string;
  clientType: string;
  email: string;
  phone: string;
  serviceSlug: string;
  projectLocation: string;
  estimatedTimeline: string;
  budgetBand: string;
  serviceSpecsJson: string;
  projectBrief: string;
  clientIpHash: string;
  createdAt: string;
}

let cachedDb: DatabaseSync | null = null;

export function initLocalSchema(db: DatabaseSync): void {
  db.exec(`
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
  `);

  const insertProject = db.prepare(`
    INSERT OR IGNORE INTO projects (
      id, code, title, client, category, service_slug, sector, location,
      scope_summary, deliverables_highlight, status, verified, image, sort_order, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  REPRESENTATIVE_PROJECTS.forEach((project, idx) => {
    insertProject.run(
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
      idx + 1,
      "2026-01-10T00:00:00.000Z"
    );
  });
}

export function getDatabase(dbPathOverride?: string): DatabaseSync {
  if (dbPathOverride) {
    const customDb = new DatabaseSync(dbPathOverride);
    initLocalSchema(customDb);
    return customDb;
  }

  if (cachedDb) return cachedDb;

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const defaultPath = path.join(dataDir, "hadala.sqlite");

  const db = new DatabaseSync(defaultPath);
  db.exec("PRAGMA journal_mode = WAL;");
  initLocalSchema(db);
  cachedDb = db;
  return db;
}

export function wrapSqliteAsD1(dbOverride?: DatabaseSync): D1DatabaseLike {
  const db = dbOverride ?? getDatabase();
  return {
    prepare(query: string): D1PreparedStatementLike {
      let boundValues: (string | number | Uint8Array | null)[] = [];
      const stmt: D1PreparedStatementLike = {
        bind(...values: unknown[]) {
          boundValues = values.map((val) => {
            if (val === undefined || val === null) return null;
            if (typeof val === "number" || typeof val === "string") return val;
            if (typeof val === "boolean") return val ? 1 : 0;
            if (val instanceof Uint8Array) return val;
            return String(val);
          });
          return stmt;
        },
        async first<T = Record<string, unknown>>() {
          const row = db.prepare(query).get(...boundValues) as T | undefined;
          return row ?? null;
        },
        async all<T = Record<string, unknown>>() {
          const rows = db.prepare(query).all(...boundValues) as T[];
          return { results: rows };
        },
        async run() {
          return db.prepare(query).run(...boundValues);
        },
      };
      return stmt;
    },
  };
}

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000,
  dbOverride?: DatabaseSync,
  nowMs = Date.now()
): RateLimitResult {
  const db = dbOverride ?? getDatabase();
  const row = db
    .prepare("SELECT count, reset_at FROM rate_limits WHERE rate_key = ?")
    .get(key) as { count: number; reset_at: number } | undefined;

  if (!row || row.reset_at <= nowMs) {
    const nextReset = nowMs + windowMs;
    db.prepare(
      `INSERT INTO rate_limits (rate_key, count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(rate_key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`
    ).run(key, nextReset);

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
  db.prepare("UPDATE rate_limits SET count = ? WHERE rate_key = ?").run(nextCount, key);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextCount),
    retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - nowMs) / 1000)),
  };
}

export function insertRfqSubmission(
  record: RfqSubmissionRecord,
  dbOverride?: DatabaseSync
): void {
  const db = dbOverride ?? getDatabase();
  db.prepare(
    `INSERT INTO rfq_submissions (
      reference_code, request_mode, tender_reference, tender_deadline,
      contact_name, organization_name, client_type, email, phone,
      service_slug, project_location, estimated_timeline, budget_band,
      service_specs_json, project_brief, client_ip_hash, created_at,
      status, admin_notes, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?)`
  ).run(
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
  );
}
