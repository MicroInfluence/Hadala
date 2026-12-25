import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import type { CompanyProfileConfig } from "@/config/company";

export function Footer({ company }: { company: CompanyProfileConfig }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-cerulean bg-petrol text-white">
      <div className="container-arch py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Logo variant="dark" compact />

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mist/85"
          >
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <Link href="/projects" className="hover:text-white">
              Projects
            </Link>
            <Link href="/leadership" className="hover:text-white">
              Leadership
            </Link>
            <Link href="/standards" className="hover:text-white">
              Standards
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-cerulean px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-horizon"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
              className="rounded-md border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-horizon hover:text-mist"
            >
              Call
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-mist/70 sm:flex-row sm:items-center">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms-of-use" className="hover:text-white">
              Terms
            </Link>
            <Link href="/legal-notice" className="hover:text-white">
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
