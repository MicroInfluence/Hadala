import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { BOARD_DIRECTORS } from "@/config/company";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Leadership",
  description:
    "Meet the Board of Directors of Hadala Nig Ltd: Trust Aigbogun, Gift Aigbogun, and Mohammed Nafisat Hassana.",
};

const GOVERNANCE_POINTS = [
  {
    title: "Accountable Stewardship",
    text: "Direct board oversight across procurement compliance, fleet verification, and project close-out.",
  },
  {
    title: "Multi-Sector Coordination",
    text: "Aligned execution connecting vehicle logistics, advisory workshops, and contracting delivery.",
  },
  {
    title: "Ethical Conduct",
    text: "Principled governance safeguarding client trust across public and private mandates.",
  },
];

export default async function LeadershipPage() {
  const company = await getCompanySettingsAsync();
  const managingDirector =
    BOARD_DIRECTORS.find((d) => d.isLead) ?? BOARD_DIRECTORS[0];

  return (
    <>
      <PageHero
        eyebrow="Meet Our Team"
        title="The Driving Force Behind Hadala Nig Ltd"
        lead={`Executive leadership guiding ${company.legalName}, formerly ${company.formerName}.`}
      />

      {/* Managing Director */}
      <section className="bg-canvas py-16 lg:py-20">
        <div className="container-arch">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-hairline bg-surface p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl bg-surface-alt">
                <Image
                  src={managingDirector.photo}
                  alt={`${managingDirector.name}, ${managingDirector.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cerulean">
                {managingDirector.role}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {managingDirector.name}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-body">
                {managingDirector.focus}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
                >
                  Contact Executive Desk
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-ink hover:text-cerulean"
                >
                  Company Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Board */}
      <section className="bg-canvas pb-16 lg:pb-24">
        <div className="container-arch grid grid-cols-1 gap-8 md:grid-cols-3">
          {BOARD_DIRECTORS.map((member) => (
            <article key={member.name} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={member.photo}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                {member.role}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                {member.focus}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="border-t border-hairline bg-surface py-16 lg:py-20">
        <div className="container-arch">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            Governance Focus
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {GOVERNANCE_POINTS.map((item) => (
              <div key={item.title} className="border-t-2 border-cerulean pt-5">
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
