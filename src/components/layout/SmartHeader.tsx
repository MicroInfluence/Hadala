"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

const ABOUT_LINKS = [
  { href: "/about", label: "Company Profile", desc: "Heritage, vision & mandate" },
  { href: "/leadership", label: "Board & Leadership", desc: "Managing Director & Directors" },
  { href: "/standards", label: "Standards & Governance", desc: "Quality, ethics & HSE" },
];

export function SmartHeader({ company }: { company: CompanyProfileConfig }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastScrollY = useRef(0);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const servicesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 16);

      if (aboutOpen || servicesOpen || drawerOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 120) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 8) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [aboutOpen, servicesOpen, drawerOpen]);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (aboutRef.current && !aboutRef.current.contains(target)) {
        setAboutOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAboutOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const isAboutActive =
    pathname === "/about" ||
    pathname === "/leadership" ||
    pathname === "/standards";
  const isServicesActive = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 border-b border-hairline bg-canvas/98 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "shadow-[0_2px_16px_rgba(9,30,40,0.08)]" : ""}`}
      >
        <div className="container-arch flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <Logo variant="light" compact />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {/* About Dropdown */}
            <div
              ref={aboutRef}
              className="relative"
              onMouseEnter={() => {
                setAboutOpen(true);
                setServicesOpen(false);
              }}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                aria-expanded={aboutOpen}
                onClick={() => {
                  setAboutOpen((prev) => !prev);
                  setServicesOpen(false);
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition-colors ${
                  isAboutActive || aboutOpen
                    ? "border-cerulean text-cerulean"
                    : "border-transparent text-ink hover:text-cerulean"
                }`}
              >
                About
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {aboutOpen && (
                <div className="absolute top-full left-0 w-64 pt-3">
                  <div className="divide-y divide-hairline border border-hairline bg-canvas shadow-[0_18px_40px_rgba(9,30,40,0.12)]">
                    {ABOUT_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setAboutOpen(false)}
                        className="group block px-4 py-3.5 transition-colors hover:bg-surface"
                      >
                        <span className="block text-sm font-semibold text-ink group-hover:text-cerulean">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-muted">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => {
                setServicesOpen(true);
                setAboutOpen(false);
              }}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => {
                  setServicesOpen((prev) => !prev);
                  setAboutOpen(false);
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition-colors ${
                  isServicesActive || servicesOpen
                    ? "border-cerulean text-cerulean"
                    : "border-transparent text-ink hover:text-cerulean"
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
                <div className="absolute top-full left-0 w-80 pt-3">
                  <div className="border border-hairline bg-canvas shadow-[0_18px_40px_rgba(9,30,40,0.12)]">
                    <div className="divide-y divide-hairline">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="group block px-4 py-3.5 transition-colors hover:bg-surface"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-cerulean">
                              {service.number}
                            </span>
                            <span className="text-sm font-semibold text-ink group-hover:text-cerulean">
                              {service.shortTitle}
                            </span>
                          </div>
                          <span className="mt-1 block text-xs leading-snug text-slate-muted">
                            {service.tagline}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-between border-t border-hairline bg-surface px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean hover:bg-mist"
                    >
                      All Capabilities
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className={`border-b-2 py-1 text-sm font-semibold transition-colors ${
                pathname === "/projects"
                  ? "border-cerulean text-cerulean"
                  : "border-transparent text-ink hover:text-cerulean"
              }`}
            >
              Projects
            </Link>

            <Link
              href="/contact"
              className={`border-b-2 py-1 text-sm font-semibold transition-colors ${
                pathname === "/contact"
                  ? "border-cerulean text-cerulean"
                  : "border-transparent text-ink hover:text-cerulean"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean sm:inline-flex"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-ink hover:border-cerulean hover:text-cerulean lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="h-[72px] lg:h-20" aria-hidden="true" />
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        company={company}
      />
    </>
  );
}
