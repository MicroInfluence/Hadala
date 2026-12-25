import { z } from "zod";
import {
  isSafeUrl,
  normalizeEmail,
  normalizePhone,
  sanitizeMultiline,
  sanitizeSingleLine,
} from "../sanitize.ts";

export const adminLoginSchema = z.object({
  email: z
    .string()
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email address."),
  password: z.string().min(6, "Enter your password.").max(200),
});

export function sanitizeAdminLogin(raw: Record<string, unknown>) {
  return {
    email: normalizeEmail(raw.email),
    password: typeof raw.password === "string" ? raw.password.slice(0, 200) : "",
  };
}

export const adminPasswordChangeSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password.").max(200),
  newPassword: z
    .string()
    .min(10, "New password must be at least 10 characters.")
    .max(200),
});

export const inquiryPatchSchema = z.object({
  status: z.enum(["new", "in_review", "responded", "archived"]).optional(),
  adminNotes: z.string().max(2000).optional(),
});

export function sanitizeInquiryPatch(raw: Record<string, unknown>) {
  return {
    status:
      typeof raw.status === "string"
        ? sanitizeSingleLine(raw.status, 30)
        : undefined,
    adminNotes:
      raw.adminNotes !== undefined
        ? sanitizeMultiline(raw.adminNotes, 2000)
        : undefined,
  };
}

const SERVICE_SLUGS = [
  "vehicle-solutions",
  "general-consultancies",
  "general-contracts",
] as const;

export const projectCreateSchema = z.object({
  id: z
    .string()
    .min(3)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only."),
  code: z.string().min(2).max(20),
  title: z.string().min(3).max(160),
  client: z.string().max(160),
  category: z.string().min(2).max(80),
  serviceSlug: z.enum(SERVICE_SLUGS),
  sector: z.string().min(2).max(100),
  location: z.string().max(120),
  scopeSummary: z.string().min(10).max(1500),
  deliverablesHighlight: z.string().min(5).max(300),
  status: z.string().min(2).max(80),
  verified: z.boolean(),
  image: z
    .string()
    .min(1)
    .max(500)
    .refine(isSafeUrl, "Use a safe /images/... path or https:// URL."),
});

export const projectUpdateSchema = projectCreateSchema.omit({ id: true }).partial();

export function sanitizeProjectPayload(raw: Record<string, unknown>) {
  const title = sanitizeSingleLine(raw.title, 160);
  const rawId = sanitizeSingleLine(raw.id, 80).toLowerCase();
  const slugFallback = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);

  return {
    id: rawId || slugFallback,
    code: sanitizeSingleLine(raw.code, 20).toUpperCase(),
    title,
    client: sanitizeSingleLine(raw.client, 160),
    category: sanitizeSingleLine(raw.category, 80),
    serviceSlug: sanitizeSingleLine(raw.serviceSlug, 40),
    sector: sanitizeSingleLine(raw.sector, 100),
    location: sanitizeSingleLine(raw.location, 120),
    scopeSummary: sanitizeMultiline(raw.scopeSummary, 1500),
    deliverablesHighlight: sanitizeSingleLine(raw.deliverablesHighlight, 300),
    status: sanitizeSingleLine(raw.status, 80),
    verified: raw.verified === true,
    image: sanitizeSingleLine(raw.image, 500),
  };
}

export const companySettingsSchema = z.object({
  legalName: z.string().min(2).max(120).optional(),
  shortName: z.string().min(2).max(60).optional(),
  formerName: z.string().max(120).optional(),
  tagline: z.string().max(200).optional(),
  vision: z.string().max(1000).optional(),
  email: z
    .string()
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email.")
    .optional(),
  phonePrimary: z.string().max(32).optional(),
  phoneSecondary: z.string().max(32).optional(),
  address: z.string().max(200).optional(),
  cityState: z.string().max(120).optional(),
  officeHours: z.string().max(120).optional(),
  rcNumber: z.string().max(60).optional(),
  leadershipName: z.string().max(120).optional(),
  leadershipTitle: z.string().max(120).optional(),
  linkedinUrl: z
    .string()
    .max(300)
    .refine((v) => v === "" || isSafeUrl(v), "Use an https:// URL or leave blank.")
    .optional(),
});

export function sanitizeCompanySettings(raw: Record<string, unknown>) {
  const out: Record<string, string | undefined> = {};
  const singleLineFields: [string, number][] = [
    ["legalName", 120],
    ["shortName", 60],
    ["formerName", 120],
    ["tagline", 200],
    ["address", 200],
    ["cityState", 120],
    ["officeHours", 120],
    ["rcNumber", 60],
    ["leadershipName", 120],
    ["leadershipTitle", 120],
    ["linkedinUrl", 300],
  ];

  for (const [key, maxLen] of singleLineFields) {
    if (raw[key] !== undefined) {
      out[key] = sanitizeSingleLine(raw[key], maxLen);
    }
  }
  if (raw.vision !== undefined) out.vision = sanitizeMultiline(raw.vision, 1000);
  if (raw.email !== undefined) out.email = normalizeEmail(raw.email);
  if (raw.phonePrimary !== undefined) out.phonePrimary = normalizePhone(raw.phonePrimary);
  if (raw.phoneSecondary !== undefined) out.phoneSecondary = normalizePhone(raw.phoneSecondary);

  return out;
}
