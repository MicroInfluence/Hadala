import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

export function Footer({ company }: { company: CompanyProfileConfig }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petrol text-white">
      <div className="container-arch py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist/80">
              {company.legalName} (formerly {company.formerName}) is a Nigerian
              multi-sector enterprise delivering institutional vehicle fleets,
              strategic consultancies, and turnkey contracting services.
            </p>
            {company.rcNumber && (
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-horizon">
                CAC RC: {company.rcNumber}
              </p>
            )}
            {company.linkedinUrl && (
              <a
                href={company.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex border border-white/25 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-mist transition-colors hover:border-horizon hover:text-white"
              >
                LinkedIn
              </a>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-horizon">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-mist/80">
              <li>
                <Link href="/about" className="hover:text-white">
                  Company Profile
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-white">
                  Board & Leadership
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white">
                  Executed Projects
                </Link>
              </li>
              <li>
                <Link href="/standards" className="hover:text-white">
                  Standards & Governance
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact & Tenders
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-horizon">
              Core Divisions
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-mist/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white"
                  >
                    <span className="mr-2 font-mono text-[11px] text-horizon">
                      {service.number}
                    </span>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-horizon hover:text-white">
                  View All Capabilities →
                </Link>
              </li>
            </ul>
          </div>

          {/* Abuja HQ */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-horizon">
              Corporate Headquarters
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-mist/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-horizon" />
                <span>
                  {company.address}
                  <br />
                  {company.cityState}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-horizon" />
                <div className="space-y-1">
                  <a
                    href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                    className="block hover:text-white"
                  >
                    {company.phonePrimary}
                  </a>
                  {company.phoneSecondary && (
                    <a
                      href={`tel:${company.phoneSecondary.replace(/\s+/g, "")}`}
                      className="block hover:text-white"
                    >
                      {company.phoneSecondary}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-horizon" />
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p className="text-xs text-mist/70">
              © {year} {company.legalName}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-5 text-xs text-mist/65">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy (NDPA)
              </Link>
              <Link href="/terms-of-use" className="hover:text-white">
                Terms of Use
              </Link>
              <Link href="/legal-notice" className="hover:text-white">
                Legal Notice
              </Link>
            </div>
          </div>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
