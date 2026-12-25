"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

const ABOUT_LINKS = [
  { href: "/about", label: "Company Profile" },
  { href: "/leadership", label: "Leadership" },
  { href: "/standards", label: "Standards" },
];

export function SmartHeader({ company }: { company: CompanyProfileConfig }) {
  void company;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const servicesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <>
      <header
        className={`sticky top-0 z-40 max-w-full overflow-x-clip border-t-[3px] border-cerulean border-b border-b-hairline bg-canvas/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-[0_2px_14px_rgba(11,31,42,0.06)]" : ""
        }`}
      >
        <div className="container-arch flex h-[74px] items-center justify-between gap-6">
          <Logo variant="light" compact />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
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
                className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  isAboutActive || aboutOpen
                    ? "text-cerulean"
                    : "text-ink hover:text-cerulean"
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
                <div className="absolute top-full left-0 w-52 pt-3">
                  <div className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-canvas shadow-[0_14px_32px_rgba(11,31,42,0.08)]">
                    {ABOUT_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setAboutOpen(false)}
                        className="block px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist/50 hover:text-cerulean"
                      >
                        {item.label}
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
                <div className="absolute top-full left-0 w-60 pt-3">
                  <div className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-canvas shadow-[0_14px_32px_rgba(11,31,42,0.08)]">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="block bg-mist/40 px-4 py-3 text-sm font-semibold text-cerulean transition-colors hover:bg-mist/70"
                    >
                      All Services
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist/50 hover:text-cerulean"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/projects"
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                pathname === "/projects"
                  ? "text-cerulean"
                  : "text-ink hover:text-cerulean"
              }`}
            >
              Projects
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-md bg-cerulean px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cerulean-hover sm:inline-flex"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ink hover:border-cerulean hover:text-cerulean lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
