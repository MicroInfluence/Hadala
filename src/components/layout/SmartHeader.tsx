"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

export function SmartHeader({ company }: { company: CompanyProfileConfig }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap text-sm font-medium transition-colors ${
      active ? "text-cerulean" : "text-ink hover:text-cerulean"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-[0_4px_20px_rgba(9,30,40,0.05)]" : ""
        }`}
      >
        <div className="container-arch flex h-[74px] items-center justify-between gap-6">
          <Logo variant="light" compact />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <Link href="/about" className={navLinkClass(pathname === "/about")}>
              About
            </Link>

            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  pathname.startsWith("/services") || servicesOpen
                    ? "text-cerulean"
                    : "text-ink hover:text-cerulean"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 w-72 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas p-2 shadow-[0_18px_42px_rgba(9,30,40,0.09)]">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-4 py-3 transition-colors hover:bg-surface"
                      >
                        <span className="block text-sm font-semibold text-ink">
                          {service.shortTitle}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-muted">
                          {service.tagline}
                        </span>
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-hairline pt-1">
                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-4 py-2.5 text-xs font-semibold text-cerulean transition-colors hover:bg-surface"
                      >
                        All Services
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/projects" className={navLinkClass(pathname === "/projects")}>
              Projects
            </Link>
            <Link href="/leadership" className={navLinkClass(pathname === "/leadership")}>
              Leadership
            </Link>
            <Link href="/standards" className={navLinkClass(pathname === "/standards")}>
              Standards
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full bg-cerulean px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover sm:inline-flex"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink hover:border-cerulean hover:text-cerulean lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        company={company}
      />
    </>
  );
}
