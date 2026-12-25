import Image from "next/image";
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

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Board of Directors"
        lead={`The executive leadership driving ${company.legalName}.`}
      />

      {/* Single Board of Directors Grid */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-8 md:grid-cols-3">
          {BOARD_DIRECTORS.map((member) => (
            <article key={member.name} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface">
                <Image
                  src={member.photo}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <h2 className="mt-5 text-xl text-ink">{member.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="border-t border-hairline bg-mist/40 py-16 lg:py-20">
        <div className="container-arch">
          <h2 className="text-2xl text-ink sm:text-3xl">Governance Focus</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {GOVERNANCE_POINTS.map((item) => (
              <div key={item.title} className="border-t-2 border-cerulean pt-5">
                <h3 className="text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TenderCtaBand />
    </>
  );
}
