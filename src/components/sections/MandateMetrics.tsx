import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY, CORE_PILLARS } from "@/config/company";

export function MandateMetrics() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
            Corporate Mandate
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built on Trust. Engineered for Dependable Delivery.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-body sm:text-base">
            {COMPANY.vision}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-body">
            Evolving from{" "}
            <strong className="font-semibold text-ink">
              {COMPANY.formerName}
            </strong>{" "}
            to{" "}
            <strong className="font-semibold text-ink">
              {COMPANY.legalName}
            </strong>
            , our enterprise unites seasoned specialists across fleet
            procurement, business advisory, and prime contracting under a single
            accountable governance model.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cerulean hover:text-cerulean-hover"
          >
            Read Company Profile
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:col-span-7">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.number} className="bg-canvas p-7">
              <span className="font-mono text-xs font-bold tracking-[0.16em] text-cerulean">
                {pillar.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
