import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CompanyProfileConfig } from "@/config/company";

export function TenderCtaBand({ company }: { company?: CompanyProfileConfig }) {
  void company;
  return (
    <section className="bg-cerulean py-12 text-white lg:py-16">
      <div className="container-arch flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="text-3xl text-white sm:text-4xl">
          Ready to work with us?
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-md bg-canvas px-7 py-3 text-sm font-semibold text-petrol transition-colors hover:bg-mist"
        >
          Contact Us
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
