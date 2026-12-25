"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, X } from "lucide-react";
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
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div
        className="absolute inset-0 bg-petrol/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="absolute top-0 right-0 flex h-full w-full max-w-sm flex-col bg-canvas shadow-2xl">
        <div className="flex h-[74px] items-center justify-between border-b border-hairline px-6">
          <Logo variant="light" compact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink hover:border-cerulean hover:text-cerulean"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-1 border-b border-hairline pb-5">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/projects", label: "Projects" },
              { href: "/leadership", label: "Leadership" },
              { href: "/standards", label: "Standards" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="block rounded-lg px-2 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface hover:text-cerulean"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-b border-hairline py-5">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-cerulean">
              Services
            </p>
            <div className="space-y-1">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={onClose}
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-body hover:bg-surface hover:text-cerulean"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="py-6">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-full bg-cerulean px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
            >
              Contact Us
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
              <a
                href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                className="hover:text-cerulean"
              >
                {company.phonePrimary}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-cerulean" />
              <a href={`mailto:${company.email}`} className="hover:text-cerulean">
                {company.email}
              </a>
            </div>
          </div>
        </nav>
      </aside>
    </div>
  );
}
