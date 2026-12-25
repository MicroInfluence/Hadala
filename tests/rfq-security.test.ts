import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {
  isAllowedRequestOrigin,
  isSafeUrl,
  normalizeEmail,
  normalizePhone,
  sanitizeMultiline,
  sanitizeSingleLine,
} from "../src/lib/sanitize.ts";
import {
  generateRfqReference,
  getInquirySubjectLabel,
  rfqSchema,
  sanitizeRfqPayload,
} from "../src/lib/validators/rfq.ts";
import {
  hashPassword,
  signAdminSession,
  verifyAdminSession,
  verifyPassword,
} from "../src/lib/auth.ts";
import {
  checkRateLimit,
  initLocalSchema,
  insertRfqSubmission,
  wrapSqliteAsD1,
} from "../src/lib/db-local.ts";
import {
  createProjectAsync,
  deleteProjectAsync,
  deleteRfqSubmissionAsync,
  getCompanySettingsAsync,
  listProjectsAsync,
  listRfqSubmissionsAsync,
  saveCompanySettingsAsync,
  updateProjectAsync,
  updateRfqSubmissionAsync,
} from "../src/lib/db.ts";
import {
  FORM_TOKEN_TTL_MS,
  signFormChallenge,
  verifyFormChallenge,
} from "../src/lib/form-token.ts";
import { verifyTurnstileToken } from "../src/lib/turnstile.ts";

function createTestDb(): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  initLocalSchema(db);
  return db;
}

test("sanitize helpers strip control bytes, NUL, and enforce lengths", () => {
  assert.equal(
    sanitizeSingleLine("  Engr.\u0000\u0007  Musa   Ade \n ", 40),
    "Engr. Musa Ade"
  );
  assert.equal(sanitizeSingleLine("A".repeat(200), 120).length, 120);
  assert.equal(
    sanitizeMultiline("Line 1\u0000\r\nLine 2\u001F", 100),
    "Line 1\nLine 2"
  );
  assert.equal(normalizeEmail("  Procurement@Hadala.COM.NG "), "procurement@hadala.com.ng");
  assert.equal(normalizePhone(" +234 (806) 315-9213abc "), "+234 (806) 315-9213");
  assert.equal(isSafeUrl("/images/services/vehicle-solutions.jpg"), true);
  assert.equal(isSafeUrl("https://hadala.com.ng/profile.pdf"), true);
  assert.equal(isSafeUrl("javascript:alert(1)"), false);
  assert.equal(isSafeUrl("data:text/html,<script>"), false);
  assert.equal(isSafeUrl("/images/../secret"), false);
});

test("rfqSchema validates Hadala inquiry payload and enforces consent", () => {
  const valid = sanitizeRfqPayload({
    requestMode: "tender",
    subject: "vehicle-solutions",
    name: "Amina Bello\u0000",
    organization: "Federal Agency",
    email: "AMINA@AGENCY.GOV.NG",
    phone: "+234 806 315 9213",
    location: "Abuja, FCT",
    tenderReference: "AGY/PROC/2026/01",
    message: "Requesting fleet supply specification for 12 utility 4x4 pickups.",
    consent: true,
    companyWebsite: "",
  });

  const parsed = rfqSchema.safeParse(valid);
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.name, "Amina Bello");
    assert.equal(parsed.data.subject, "vehicle-solutions");
    assert.equal(parsed.data.requestMode, "tender");
  }

  const noConsent = sanitizeRfqPayload({
    subject: "general-consultancies",
    name: "Ade Okafor",
    email: "ade@example.org",
    message: "Inquiry regarding capacity building workshop schedule in Abuja.",
    consent: false,
  });
  assert.equal(rfqSchema.safeParse(noConsent).success, false);

  assert.equal(
    getInquirySubjectLabel("general-contracts"),
    "General Contracting Services"
  );
  assert.match(generateRfqReference(), /^HDL-RFQ-\d{8}-[A-F0-9]{4}$/);
});

test("SQLite rate limit allows 5 attempts and blocks 6th with Retry-After", () => {
  const db = createTestDb();
  const base = 1_700_000_000_000;

  for (let i = 1; i <= 5; i += 1) {
    const res = checkRateLimit("rfq:127.0.0.1", 5, 15 * 60 * 1000, db, base + i * 1000);
    assert.equal(res.allowed, true);
    assert.equal(res.remaining, 5 - i);
  }

  const blocked = checkRateLimit("rfq:127.0.0.1", 5, 15 * 60 * 1000, db, base + 9000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 0);
});

test("Inquiry CRUD, Project CRUD, and Site Settings persist cleanly", async () => {
  const rawDb = createTestDb();
  const d1 = wrapSqliteAsD1(rawDb);

  const ref = generateRfqReference();
  insertRfqSubmission(
    {
      referenceCode: ref,
      requestMode: "rfq",
      tenderReference: "",
      tenderDeadline: "",
      contactName: "Engr. Tunde Lawal",
      organizationName: "State Water Board",
      clientType: "rfq",
      email: "tunde@example.org",
      phone: "+234 705 470 6999",
      serviceSlug: "general-contracts",
      projectLocation: "Edo State",
      estimatedTimeline: "",
      budgetBand: "",
      serviceSpecsJson: "{}",
      projectBrief: "Solar motorized borehole installation inquiry for rural district.",
      clientIpHash: "hash123",
      createdAt: new Date().toISOString(),
    },
    rawDb
  );

  const listed = await listRfqSubmissionsAsync({}, d1);
  assert.equal(listed.counts.total, 1);
  assert.equal(listed.counts.new, 1);

  const updated = await updateRfqSubmissionAsync(
    ref,
    { status: "responded", adminNotes: "Proposal sent" },
    d1
  );
  assert.equal(updated?.status, "responded");
  assert.equal(updated?.adminNotes, "Proposal sent");

  assert.equal(await deleteRfqSubmissionAsync(ref, d1), true);
  assert.equal((await listRfqSubmissionsAsync({}, d1)).counts.total, 0);

  const initialProjects = await listProjectsAsync(d1);
  assert.equal(initialProjects.length, 6);
  assert.equal(initialProjects.filter((p) => p.verified).length, 3);

  await createProjectAsync(
    {
      id: "test-fleet-lot",
      code: "PRJ-07",
      title: "Test Fleet Delivery Lot",
      client: "Test Agency",
      category: "Vehicle Solutions",
      serviceSlug: "vehicle-solutions",
      sector: "Public Sector",
      location: "Abuja",
      scopeSummary: "Delivery of operational utility pickups.",
      deliverablesHighlight: "Inspected & handed over",
      status: "Completed",
      verified: true,
      image: "/images/services/vehicle-solutions.jpg",
    },
    d1
  );
  assert.equal((await listProjectsAsync(d1)).length, 7);

  const patchedProj = await updateProjectAsync(
    "test-fleet-lot",
    { status: "Commissioned" },
    d1
  );
  assert.equal(patchedProj?.status, "Commissioned");
  assert.equal(await deleteProjectAsync("test-fleet-lot", d1), true);

  const saved = await saveCompanySettingsAsync({ rcNumber: "RC-123456" }, d1);
  assert.equal(saved.rcNumber, "RC-123456");
  const reloaded = await getCompanySettingsAsync(d1);
  assert.equal(reloaded.rcNumber, "RC-123456");
});

test("PBKDF2 password hashing and HMAC admin session signing verify securely", async () => {
  const secret = "test-hadala-session-secret-0123456789abcdef";
  const hash = await hashPassword("StrongHadalaPass!2026");
  assert.equal(await verifyPassword("StrongHadalaPass!2026", hash), true);
  assert.equal(await verifyPassword("WrongPassword", hash), false);

  const token = await signAdminSession(
    { uid: 1, email: "info@hadala.com.ng", name: "Admin", role: "admin" },
    60,
    secret
  );
  const valid = await verifyAdminSession(token, secret);
  assert.equal(valid?.email, "info@hadala.com.ng");

  // Tampered token rejected
  assert.equal(await verifyAdminSession(`${token}x`, secret), null);
  // Expired token rejected
  const futureEpoch = Math.floor(Date.now() / 1000) + 120;
  assert.equal(await verifyAdminSession(token, secret, futureEpoch), null);
});

test("HMAC form challenge enforces minimum fill time and expiry", async () => {
  const secret = "form-test-secret-0123456789abcdef";
  const issuedAt = 1_700_000_000_000;
  const token = await signFormChallenge(issuedAt, secret);

  const tooFast = await verifyFormChallenge(token, {
    nowMs: issuedAt + 500,
    secretOverride: secret,
  });
  assert.equal(tooFast.ok, false);
  if (!tooFast.ok) assert.equal(tooFast.reason, "too_fast");

  const valid = await verifyFormChallenge(token, {
    nowMs: issuedAt + 5000,
    secretOverride: secret,
  });
  assert.equal(valid.ok, true);

  const expired = await verifyFormChallenge(token, {
    nowMs: issuedAt + FORM_TOKEN_TTL_MS + 1000,
    secretOverride: secret,
  });
  assert.equal(expired.ok, false);
  if (!expired.ok) assert.equal(expired.reason, "expired");
});

test("Turnstile verification rejects missing token and unconfigured secret", async () => {
  const missing = await verifyTurnstileToken({
    token: "",
    expectedAction: "contact",
  });
  assert.equal(missing.ok, false);

  const unconfigured = await verifyTurnstileToken({
    token: "dummy-token-value",
    expectedAction: "contact",
    secretOverride: "",
    hostnamesOverride: "",
  });
  assert.equal(unconfigured.ok, false);
});

test("isAllowedRequestOrigin enforces exact host match", () => {
  assert.equal(isAllowedRequestOrigin(null, "hadala.com.ng"), true);
  assert.equal(
    isAllowedRequestOrigin("https://hadala.com.ng", "hadala.com.ng"),
    true
  );
  assert.equal(
    isAllowedRequestOrigin("https://evil.example", "hadala.com.ng"),
    false
  );
  assert.equal(
    isAllowedRequestOrigin(
      "https://admin.hadala.com.ng",
      "hadala.com.ng",
      "https://admin.hadala.com.ng"
    ),
    true
  );
});
