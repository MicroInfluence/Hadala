import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import type { CompanyProfileConfig } from "@/config/company";

export function TenderCtaBand({ company }: { company: CompanyProfileConfig }) {
  return (
    <section className="relative overflow-hidden bg-petrol py-16 text-white lg:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(41,144,179,0.28),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="container-arch relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-horizon">
            Procurement & Advisory Desk
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Discuss Your Next Fleet, Advisory, or Contracting Mandate?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-mist/85 sm:text-base">
            Submit an RFQ, tender pre-qualification request, or consultation
            brief directly to our Abuja headquarters for structured follow-up.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-cerulean px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-horizon"
          >
            Submit an Inquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="flex flex-wrap gap-5 text-xs text-mist/85">
            <a
              href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-horizon" />
              {company.phonePrimary}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-horizon" />
              {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
