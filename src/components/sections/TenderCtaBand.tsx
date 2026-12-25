import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CompanyProfileConfig } from "@/config/company";

export function TenderCtaBand({ company }: { company: CompanyProfileConfig }) {
  return (
    <section className="bg-cerulean py-14 text-white lg:py-20">
      <div className="container-arch max-w-2xl text-center">
        <h2 className="text-3xl text-white sm:text-4xl">
          Ready to work with {company.legalName}?
        </h2>
        <p className="mt-3 text-base text-mist/90">
          Send your vehicle supply, consultancy, or contracting brief to our
          Abuja office.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-canvas px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist"
          >
            Request a Proposal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 text-sm text-mist/85">
          <a
            href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
            className="hover:text-white"
          >
            {company.phonePrimary}
          </a>
          {" | "}
          <a href={`mailto:${company.email}`} className="hover:text-white">
            {company.email}
          </a>
        </p>
      </div>
    </section>
  );
}
