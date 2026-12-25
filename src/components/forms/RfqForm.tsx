"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove?: (widgetId?: string) => void;
    };
  }
}

const MODES = [
  { key: "rfq", label: "Request Proposal" },
  { key: "tender", label: "Tender / Pre-Qualification" },
  { key: "consultation", label: "Advisory Consultation" },
] as const;

const SUBJECTS = [
  { value: "vehicle-solutions", label: "Comprehensive Vehicle Solutions" },
  { value: "general-consultancies", label: "General Consultancies" },
  { value: "general-contracts", label: "General Contracting Services" },
  { value: "general-inquiry", label: "General Corporate Inquiry" },
];

export function RfqForm({ defaultSubject = "vehicle-solutions" }: { defaultSubject?: string }) {
  const initialSubject = SUBJECTS.some((s) => s.value === defaultSubject)
    ? defaultSubject
    : "general-inquiry";

  const [requestMode, setRequestMode] = useState<(typeof MODES)[number]["key"]>("rfq");
  const [subject, setSubject] = useState(initialSubject);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [tenderReference, setTenderReference] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [formToken, setFormToken] = useState("");
  const [turnstileSiteKey, setTurnstileSiteKey] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState("");

  const loadChallenge = async () => {
    try {
      const res = await fetch("/api/rfq/challenge", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        formToken?: string;
        turnstileSiteKey?: string;
      };
      if (data.formToken) setFormToken(data.formToken);
      if (data.turnstileSiteKey) setTurnstileSiteKey(data.turnstileSiteKey);
    } catch {
      // Retry happens naturally on refresh
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/rfq/challenge", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { formToken?: string; turnstileSiteKey?: string } | null) => {
        if (cancelled || !data) return;
        if (data.formToken) setFormToken(data.formToken);
        if (data.turnstileSiteKey) setTurnstileSiteKey(data.turnstileSiteKey);
      })
      .catch(() => {
        // Retry happens naturally on refresh
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileLoaded || !turnstileRef.current || !window.turnstile) {
      return;
    }
    if (widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: turnstileSiteKey,
      action: "contact",
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });

    return () => {
      if (widgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [turnstileSiteKey, turnstileLoaded]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestMode,
          subject,
          name,
          organization,
          email,
          phone,
          location,
          tenderReference,
          message,
          consent,
          companyWebsite,
          formToken,
          "cf-turnstile-response": turnstileToken,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        referenceCode?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        setErrorMessage(data.message ?? "Unable to submit your inquiry.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        if (data.code === "CHALLENGE_EXPIRED") {
          void loadChallenge();
        }
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken("");
        }
        return;
      }

      setSubmittedRef(data.referenceCode ?? "HDL-RFQ");
    } catch {
      setErrorMessage("Network error. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="border border-hairline bg-surface p-8 sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center bg-cerulean text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-ink">
          Inquiry Logged Successfully
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-body">
          Thank you for reaching out to Hadala Nig Ltd. Your submission has been
          routed to our Abuja procurement and advisory desk.
        </p>
        <div className="mt-6 border border-hairline bg-canvas p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
            Tracking Reference
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-cerulean">
            {submittedRef}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef("");
            setMessage("");
            setTenderReference("");
            setConsent(false);
            void loadChallenge();
          }}
          className="mt-7 inline-flex items-center gap-2 border border-hairline-strong px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:border-cerulean hover:text-cerulean"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-canvas p-6 sm:p-8 lg:p-10"
      noValidate
    >
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
          onLoad={() => setTurnstileLoaded(true)}
        />
      )}

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-6">
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setRequestMode(m.key)}
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
              requestMode === m.key
                ? "border-petrol bg-petrol text-white"
                : "border-hairline bg-surface text-ink hover:border-cerulean hover:text-cerulean"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-6 border border-error/30 bg-error/5 px-4 py-3 text-sm font-medium text-error"
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-subject"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Division / Subject *
          </label>
          <select
            id="rfq-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          >
            {SUBJECTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="rfq-name"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Full Name *
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Engr. / Dr. / Full Name"
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-error">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-org"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Organization / Agency
          </label>
          <input
            id="rfq-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Ministry, Agency, or Company"
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="rfq-email"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Business Email *
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organization.org"
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-error">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-phone"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Phone Number
          </label>
          <input
            id="rfq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-error">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-location"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Project / Delivery Location
          </label>
          <input
            id="rfq-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Abuja, Edo State, Nationwide"
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
        </div>

        {requestMode === "tender" && (
          <div>
            <label
              htmlFor="rfq-tender-ref"
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
            >
              Tender / Lot Reference
            </label>
            <input
              id="rfq-tender-ref"
              type="text"
              value={tenderReference}
              onChange={(e) => setTenderReference(e.target.value)}
              placeholder="e.g. MDA/PROC/2026/LOT-02"
              className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-message"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
          >
            Scope / Inquiry Brief *
          </label>
          <textarea
            id="rfq-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Outline required vehicle specifications, advisory workshop goals, or contracting scope..."
            className="mt-2 w-full border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-error">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-website">Company Website</label>
        <input
          id="company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      {turnstileSiteKey && <div ref={turnstileRef} className="mt-5" />}

      <div className="mt-6 flex items-start gap-3">
        <input
          id="rfq-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-cerulean"
        />
        <label htmlFor="rfq-consent" className="text-xs leading-relaxed text-slate-body">
          I agree that Hadala Nig Ltd may process this inquiry in accordance with
          the{" "}
          <Link href="/privacy-policy" className="font-semibold text-cerulean underline">
            Privacy Policy (NDPA 2023)
          </Link>{" "}
          solely to respond to my request.
        </label>
      </div>
      {fieldErrors.consent && (
        <p className="mt-1 text-xs text-error">{fieldErrors.consent}</p>
      )}

      <div className="mt-8">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-petrol px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Send Inquiry to Abuja Desk
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
