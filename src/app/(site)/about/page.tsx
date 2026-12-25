import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { BOARD_DIRECTORS, CORE_PILLARS, VERIFIED_CLIENTS } from "@/config/company";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Company Profile",
  description:
    "About Hadala Nig Ltd (formerly E.T.A Global Projects Ltd) — Abuja-based multi-sector vehicle supply, consultancy, and contracting enterprise.",
};

export default async function AboutPage() {
  const company = await getCompanySettingsAsync();

  const factRows: { label: string; value: string }[] = [
    { label: "Legal Entity", value: company.legalName },
    { label: "Formerly Known As", value: company.formerName },
    ...(company.rcNumber ? [{ label: "CAC Registration", value: company.rcNumber }] : []),
    ...(company.leadershipName
      ? [
          {
            label: company.leadershipTitle || "Leadership",
            value: company.leadershipName,
          },
        ]
      : []),
    { label: "Headquarters", value: `${company.address}, ${company.cityState}` },
    {
      label: "Core Divisions",
      value: "Vehicle Solutions, General Consultancies & General Contracting",
    },
    { label: "Office Hours", value: company.officeHours },
    { label: "Direct Desk", value: `${company.phonePrimary} / ${company.email}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="About Hadala Nig Ltd"
        title="An Institutional Partner Built on Integrity, Evolution & Execution"
        lead={`Formerly operating as ${company.formerName}, ${company.legalName} delivers high-standard vehicle supply, strategic consultancy, and turnkey contracting across Nigeria.`}
        meta={`Headquartered in ${company.cityState}`}
      />

      {/* Profile Overview */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
              Our Heritage & Vision
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              From Proven Roots to Multi-Sector Corporate Authority
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-body sm:text-base">
              {company.legalName} carries forward a track record originally
              established under{" "}
              <strong className="font-semibold text-ink">
                {company.formerName}
              </strong>
              . Over successive mandates, we have grown into a versatile,
              client-aligned enterprise serving federal agencies, security
              institutions, multilateral bodies, and corporate organizations.
            </p>
            <div className="mt-6 border-l-2 border-cerulean bg-surface p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cerulean">
                Vision Statement
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {company.vision}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-petrol px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean"
              >
                Review Executed Contracts
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/standards"
                className="inline-flex items-center border border-hairline-strong px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cerulean hover:text-cerulean"
              >
                Standards & Governance
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-surface">
              <Image
                src="/images/about/abuja-hq.jpg"
                alt="Hadala Nig Ltd Abuja corporate headquarters district"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-muted">
              Corporate Operations Hub • Wuse 2, Abuja, FCT
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Hadala */}
      <section className="border-y border-hairline bg-surface py-16 lg:py-24">
        <div className="container-arch">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
            Operating Principles
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why Institutions Choose Hadala Nig Ltd
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4">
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

      {/* Board of Directors */}
      <section className="border-b border-hairline bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
                Executive Leadership
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Board of Directors
              </h2>
            </div>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cerulean hover:text-cerulean-hover"
            >
              View Governance & Leadership
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BOARD_DIRECTORS.map((member) => (
              <div
                key={member.name}
                className="border border-hairline bg-surface p-7"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center bg-petrol font-mono text-sm font-bold tracking-[0.1em] text-mist">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-body">
                  {member.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Fact Sheet & Clients */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
              Corporate Profile Sheet
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Procurement Readiness & Details
            </h2>
            <dl className="mt-6 divide-y divide-hairline border border-hairline">
              {factRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 bg-canvas px-5 py-4 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
              Verified Engagements
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Institutional Clients
            </h2>
            <div className="mt-6 space-y-4">
              {VERIFIED_CLIENTS.map((client) => (
                <div
                  key={client.acronym}
                  className="border border-hairline bg-surface p-5"
                >
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-cerulean">
                    {client.acronym}
                  </p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    {client.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-body">
                    {client.engagement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
