import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import type { CompanyProfileConfig } from "@/config/company";
import { SERVICES } from "@/data/services";

export function Footer({ company }: { company: CompanyProfileConfig }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-cerulean bg-surface text-ink">
      <div className="container-arch py-14 lg:py-16">
        {/* Top Identity & Direct Contact */}
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <Logo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-slate-body">
              Formerly {company.formerName}. {company.address},{" "}
              {company.cityState}.
            </p>
            {company.rcNumber && (
              <p className="mt-1 text-xs text-slate-muted">
                RC: {company.rcNumber}
              </p>
            )}
          </div>

          <div className="space-y-1.5 text-sm md:text-right">
            <a
              href={`mailto:${company.email}`}
              className="block font-semibold text-cerulean transition-colors hover:text-ink"
            >
              {company.email}
            </a>
            <a
              href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
              className="block text-slate-body transition-colors hover:text-ink"
            >
              {company.phonePrimary}
            </a>
            {company.phoneSecondary && (
              <a
                href={`tel:${company.phoneSecondary.replace(/\s+/g, "")}`}
                className="block text-slate-body transition-colors hover:text-ink"
              >
                {company.phoneSecondary}
              </a>
            )}
          </div>
        </div>

        {/* Clean 3-Column Directory */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-steel">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
              <li>
                <Link href="/about" className="hover:text-cerulean">
                  About
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-cerulean">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cerulean">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/standards" className="hover:text-cerulean">
                  Standards
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-steel">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-cerulean"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-cerulean">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-steel">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
              <li>
                <Link href="/privacy-policy" className="hover:text-cerulean">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-cerulean">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/legal-notice" className="hover:text-cerulean">
                  Legal Notice
                </Link>
              </li>
              {company.linkedinUrl && (
                <li>
                  <a
                    href={company.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cerulean"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-hairline pt-6 text-xs text-slate-muted sm:flex-row sm:items-center">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>{company.cityState}</p>
        </div>
      </div>
    </footer>
  );
}
