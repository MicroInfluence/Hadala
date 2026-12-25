"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  company: CompanyProfileConfig;
}

export function MobileDrawer({ open, onClose, company }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div
        className="absolute inset-0 bg-petrol/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="absolute top-0 right-0 flex h-full w-full max-w-sm flex-col bg-canvas shadow-2xl">
        <div className="flex h-[72px] items-center justify-between border-b border-hairline px-6">
          <Logo variant="light" compact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-ink hover:border-cerulean hover:text-cerulean"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-1 border-b border-hairline pb-5">
            <Link
              href="/"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Company Profile
            </Link>
            <Link
              href="/leadership"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Board & Leadership
            </Link>
            <Link
              href="/standards"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Standards & Governance
            </Link>
            <Link
              href="/projects"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Executed Projects
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="block py-2.5 text-base font-semibold text-ink hover:text-cerulean"
            >
              Contact Desk
            </Link>
          </div>

          <div className="border-b border-hairline py-5">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              Core Divisions
            </p>
            <div className="space-y-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between border border-hairline bg-surface px-3.5 py-3 text-sm font-semibold text-ink hover:border-cerulean hover:text-cerulean"
                >
                  <span>
                    <span className="mr-2 font-mono text-[11px] text-cerulean">
                      {service.number}
                    </span>
                    {service.shortTitle}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-muted" />
                </Link>
              ))}
            </div>
          </div>

          <div className="py-5">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 bg-petrol px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3 border-t border-hairline pt-5 text-xs text-slate-body">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
              <span>
                {company.address}, {company.cityState}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-cerulean" />
              <a href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`} className="hover:text-cerulean">
                {company.phonePrimary}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-cerulean" />
              <a href={`mailto:${company.email}`} className="hover:text-cerulean">
                {company.email}
              </a>
            </div>
            {company.linkedinUrl && (
              <div className="pt-2">
                <a
                  href={company.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-hairline-strong px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink hover:border-cerulean hover:text-cerulean"
                >
                  LinkedIn Profile
                </a>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </div>
  );
}
