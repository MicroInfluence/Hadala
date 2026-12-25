"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SERVICES } from "@/data/services";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ABOUT_ITEMS = [
  { href: "/about", label: "Company Profile" },
  { href: "/leadership", label: "Leadership" },
  { href: "/standards", label: "Standards" },
];

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<"about" | "services" | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isAboutActive =
    pathname === "/about" ||
    pathname === "/leadership" ||
    pathname === "/standards";

  return (
    <div
      className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-canvas lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="flex h-[74px] w-full shrink-0 items-center justify-between border-t-[3px] border-cerulean border-b border-b-hairline px-6">
        <Logo variant="light" compact />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ink hover:border-cerulean hover:text-cerulean"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="flex-1 divide-y divide-hairline px-6 py-4"
      >
        <Link
          href="/"
          onClick={onClose}
          className={`block py-4 text-lg font-medium ${
            pathname === "/" ? "text-cerulean" : "text-ink"
          }`}
        >
          Home
        </Link>

        {/* About Accordion */}
        <div>
          <button
            type="button"
            aria-expanded={expanded === "about"}
            onClick={() =>
              setExpanded((prev) => (prev === "about" ? null : "about"))
            }
            className={`flex w-full items-center justify-between py-4 text-lg font-medium ${
              isAboutActive ? "text-cerulean" : "text-ink"
            }`}
          >
            About
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                expanded === "about" ? "rotate-180 text-cerulean" : "text-slate-muted"
              }`}
            />
          </button>
          {expanded === "about" && (
            <div className="space-y-1 pb-4 pl-4">
              {ABOUT_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`block py-2.5 text-base ${
                    pathname === item.href
                      ? "font-medium text-cerulean"
                      : "text-slate-body"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Services Accordion */}
        <div>
          <button
            type="button"
            aria-expanded={expanded === "services"}
            onClick={() =>
              setExpanded((prev) => (prev === "services" ? null : "services"))
            }
            className={`flex w-full items-center justify-between py-4 text-lg font-medium ${
              pathname.startsWith("/services") ? "text-cerulean" : "text-ink"
            }`}
          >
            Services
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                expanded === "services"
                  ? "rotate-180 text-cerulean"
                  : "text-slate-muted"
              }`}
            />
          </button>
          {expanded === "services" && (
            <div className="space-y-1 pb-4 pl-4">
              <Link
                href="/services"
                onClick={onClose}
                className={`block py-2.5 text-base ${
                  pathname === "/services"
                    ? "font-medium text-cerulean"
                    : "text-slate-body"
                }`}
              >
                All Services
              </Link>
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={onClose}
                  className={`block py-2.5 text-base ${
                    pathname === `/services/${service.slug}`
                      ? "font-medium text-cerulean"
                      : "text-slate-body"
                  }`}
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/projects"
          onClick={onClose}
          className={`block py-4 text-lg font-medium ${
            pathname === "/projects" ? "text-cerulean" : "text-ink"
          }`}
        >
          Projects
        </Link>

        <Link
          href="/contact"
          onClick={onClose}
          className={`block py-4 text-lg font-medium ${
            pathname === "/contact" ? "text-cerulean" : "text-ink"
          }`}
        >
          Contact
        </Link>
      </nav>
    </div>
  );
}
