import Link from "next/link";
import { ArrowRight, ShieldCheck, Building2, Scale } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { BOARD_DIRECTORS } from "@/config/company";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Board & Leadership",
  description:
    "Executive leadership and Board of Directors guiding Hadala Nig Ltd across vehicle solutions, consultancies, and general contracting.",
};

const GOVERNANCE_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Accountable Mandate Stewardship",
    text: "Direct board visibility over procurement compliance, institutional fleet verification, and contract close-out documentation.",
  },
  {
    icon: Building2,
    title: "Multi-Sector Execution Oversight",
    text: "Coordinated leadership linking vehicle supply logistics, strategic advisory workshops, and civil infrastructure delivery.",
  },
  {
    icon: Scale,
    title: "Ethics & Stakeholder Integrity",
    text: "Principled governance safeguarding client trust across federal agencies, multilateral bodies, and private enterprises.",
  },
];

export default async function LeadershipPage() {
  const company = await getCompanySettingsAsync();
  const managingDirector =
    BOARD_DIRECTORS.find((d) => d.isLead) ?? BOARD_DIRECTORS[0];

  return (
    <>
      <PageHero
        eyebrow="Board & Governance"
        title="Executive Leadership Guiding Hadala Nig Ltd"
        lead={`Strategic direction and corporate oversight delivered by the Board of Directors of ${company.legalName} (formerly ${company.formerName}).`}
        meta={`Corporate Headquarters • ${company.cityState}`}
      />

      {/* Managing Director Spotlight */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <div className="grid grid-cols-1 gap-8 border border-hairline bg-surface p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
            <div className="lg:col-span-3">
              <div className="flex aspect-square w-32 items-center justify-center border border-horizon/40 bg-petrol sm:w-40 lg:w-full">
                <span className="font-mono text-4xl font-bold tracking-[0.12em] text-mist lg:text-5xl">
                  {managingDirector.initials}
                </span>
              </div>
            </div>

            <div className="lg:col-span-9">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
                Executive Office
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {managingDirector.name}
              </h2>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-steel">
                {managingDirector.role} • {company.legalName}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-body sm:text-base">
                {managingDirector.focus}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-petrol px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean"
                >
                  Company Profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-hairline-strong bg-canvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                >
                  Contact Executive Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Directors Grid */}
      <section className="border-y border-hairline bg-surface py-16 lg:py-24">
        <div className="container-arch">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
            Corporate Governance
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Board of Directors
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BOARD_DIRECTORS.map((member) => (
              <article
                key={member.name}
                className="flex flex-col border border-hairline bg-canvas p-8"
              >
                <div className="flex items-center justify-between border-b border-hairline pb-6">
                  <div className="flex h-14 w-14 items-center justify-center bg-petrol font-mono text-lg font-bold tracking-[0.1em] text-mist">
                    {member.initials}
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cerulean">
                    {member.isLead ? "Lead Executive" : "Board Member"}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-steel">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-body">
                  {member.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Governance & Oversight */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
            Institutional Governance & Oversight
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Structured Accountability Across Every Division
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {GOVERNANCE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="bg-canvas p-7">
                  <div className="inline-flex h-10 w-10 items-center justify-center bg-mist text-cerulean">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
