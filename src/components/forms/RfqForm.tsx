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

const SUBJECTS = [
  { value: "vehicle-solutions", label: "Vehicle Solutions" },
  { value: "general-consultancies", label: "General Consultancies" },
  { value: "general-contracts", label: "General Contracts" },
  { value: "general-inquiry", label: "General Inquiry" },
];

export function RfqForm({
  defaultSubject = "vehicle-solutions",
}: {
  defaultSubject?: string;
}) {
  const initialSubject = SUBJECTS.some((s) => s.value === defaultSubject)
    ? defaultSubject
    : "general-inquiry";

  const [subject, setSubject] = useState(initialSubject);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
    if (
      !turnstileSiteKey ||
      !turnstileLoaded ||
      !turnstileRef.current ||
      !window.turnstile
    ) {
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
          requestMode: "rfq",
          subject,
          name,
          organization: "",
          email,
          phone,
          location: "",
          tenderReference: "",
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
        setErrorMessage(data.message ?? "Unable to submit your message.");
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
      <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-cerulean" />
        <h2 className="mt-3 text-2xl text-ink">Message Sent</h2>
        <p className="mt-1.5 text-sm text-slate-body">
          Reference: <span className="font-semibold text-cerulean">{submittedRef}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef("");
            setMessage("");
            setConsent(false);
            void loadChallenge();
          }}
          className="mt-6 rounded-md border border-hairline-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-cerulean hover:text-cerulean"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-md border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-cerulean focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-hairline bg-canvas p-5 sm:p-7"
      noValidate
    >
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
          onLoad={() => setTurnstileLoaded(true)}
        />
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-error/30 bg-error/5 px-3.5 py-2.5 text-sm text-error"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-subject"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-steel"
          >
            Service
          </label>
          <select
            id="rfq-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass}
          >
            {SUBJECTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-name"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-steel"
          >
            Full Name *
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-error">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-email"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-steel"
          >
            Email *
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-error">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="rfq-phone"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-steel"
          >
            Phone
          </label>
          <input
            id="rfq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className={inputClass}
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-error">{fieldErrors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-message"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-steel"
          >
            Message *
          </label>
          <textarea
            id="rfq-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            className={inputClass}
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-error">{fieldErrors.message}</p>
          )}
        </div>
      </div>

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

      {turnstileSiteKey && <div ref={turnstileRef} className="mt-4" />}

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="rfq-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-cerulean"
        />
        <label
          htmlFor="rfq-consent"
          className="text-xs leading-relaxed text-slate-body"
        >
          I agree to the{" "}
          <Link href="/privacy-policy" className="font-semibold text-cerulean underline">
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {fieldErrors.consent && (
        <p className="mt-1 text-xs text-error">{fieldErrors.consent}</p>
      )}

      <div className="mt-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-cerulean px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cerulean-hover disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
