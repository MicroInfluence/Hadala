import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CompanyProfileConfig } from "@/config/company";

export function TenderCtaBand({ company }: { company: CompanyProfileConfig }) {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="container-arch">
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-petrol px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:py-16">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start a Conversation
            </h2>
            <p className="mt-3 text-base text-mist/85">
              Send your fleet, consultancy, or contracting inquiry to our Abuja
              office.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-canvas px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-mist"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex flex-wrap gap-5 text-sm text-mist/80">
              <a
                href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                className="hover:text-white"
              >
                {company.phonePrimary}
              </a>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
