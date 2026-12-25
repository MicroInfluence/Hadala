import crypto from "node:crypto";
import { z } from "zod";
import {
  normalizeEmail,
  normalizePhone,
  sanitizeMultiline,
  sanitizeSingleLine,
} from "../sanitize.ts";
import { getServiceTitle } from "../../data/services.ts";

export const ALLOWED_REQUEST_MODES = ["rfq", "tender", "consultation"] as const;
export const ALLOWED_INQUIRY_SUBJECTS = [
  "vehicle-solutions",
  "general-consultancies",
  "general-contracts",
  "general-inquiry",
] as const;

export const rfqSchema = z.object({
  requestMode: z.enum(ALLOWED_REQUEST_MODES).default("rfq"),
  subject: z.enum(ALLOWED_INQUIRY_SUBJECTS).default("general-inquiry"),
  name: z
    .string()
    .min(2, "Enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  organization: z.string().max(160, "Organization must be 160 characters or fewer."),
  email: z
    .string()
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid business email address."),
  phone: z
    .string()
    .refine(
      (val) => val === "" || val.replace(/[^0-9]/g, "").length >= 7,
      "Enter a valid phone number or leave blank."
    ),
  location: z.string().max(120, "Location must be 120 characters or fewer."),
  tenderReference: z.string().max(100, "Tender reference is too long."),
  message: z
    .string()
    .min(15, "Provide a brief project or inquiry summary (at least 15 characters).")
    .max(4000, "Message must be 4,000 characters or fewer."),
  consent: z.literal(true, {
    message: "Please confirm you agree to our privacy policy.",
  }),
  companyWebsite: z.string().max(200),
});

export type RfqPayloadInput = z.infer<typeof rfqSchema>;

export function sanitizeRfqPayload(raw: Record<string, unknown>) {
  const rawMode = sanitizeSingleLine(raw.requestMode, 30).toLowerCase();
  const rawSubject = sanitizeSingleLine(raw.subject, 60).toLowerCase();

  return {
    requestMode: (ALLOWED_REQUEST_MODES as readonly string[]).includes(rawMode)
      ? rawMode
      : "rfq",
    subject: (ALLOWED_INQUIRY_SUBJECTS as readonly string[]).includes(rawSubject)
      ? rawSubject
      : "general-inquiry",
    name: sanitizeSingleLine(raw.name, 120),
    organization: sanitizeSingleLine(raw.organization, 160),
    email: normalizeEmail(raw.email),
    phone: normalizePhone(raw.phone),
    location: sanitizeSingleLine(raw.location, 120),
    tenderReference: sanitizeSingleLine(raw.tenderReference, 100),
    message: sanitizeMultiline(raw.message, 4000),
    consent: raw.consent === true,
    companyWebsite: sanitizeSingleLine(raw.companyWebsite, 200),
  };
}

export function generateRfqReference(date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `HDL-RFQ-${y}${m}${d}-${rand}`;
}

export function getInquirySubjectLabel(subject: string): string {
  if (subject === "general-inquiry") return "General Corporate Inquiry";
  return getServiceTitle(subject);
}
