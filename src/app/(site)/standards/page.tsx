import { ShieldCheck, FileCheck2, HardHat, Scale } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Standards & Governance",
  description:
    "Quality assurance, OEM fleet traceability, HSE field governance, and ethical contracting practices at Hadala Nig Ltd.",
};

const FRAMEWORKS = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance Without Compromise",
    description:
      "Every contract operates under documented inspection gates—from vehicle chassis verification and dealer provenance checks to material approval and commissioning logs on civil infrastructure works.",
    points: [
      "Pre-dispatch mechanical and safety checklists for supplied fleets",
      "Documented material compliance on borehole and civil installations",
      "Structured close-out dossiers supporting client audit readiness",
    ],
  },
  {
    icon: FileCheck2,
    title: "OEM Fleet Traceability & Compliance",
    description:
      "Our vehicle procurement workflows protect institutional buyers against grey-market or mismatched deliveries by verifying specification alignment, documentation integrity, and authorized supply chains.",
    points: [
      "VIN-traceable inspection reports per delivered unit",
      "Alignment with agency tender and operational terrain specs",
      "Complete customs, statutory, and formal handover records",
    ],
  },
  {
    icon: HardHat,
    title: "Field HSE & Community Stewardship",
    description:
      "When executing infrastructure contracts such as community motorized borehole facilities, Hadala enforces safe site supervision that safeguards project personnel, host communities, and finished assets.",
    points: [
      "Disciplined mobilization and active site hazard awareness",
      "Respectful host-community liaison throughout execution",
      "Clean commissioning and practical operator handover guidance",
    ],
  },
  {
    icon: Scale,
    title: "Ethical Business Practices",
    description:
      "Trust is the foundation of every lasting public and private sector relationship. We uphold transparent pricing, fair procurement conduct, and principled confidentiality across consultancy mandates.",
    points: [
      "Strict compliance with Nigerian statutory & procurement ethics",
      "Confidential handling of client strategy and tender records",
      "Single-point accountability from mobilization to completion",
    ],
  },
];

export default async function StandardsPage() {
  const company = await getCompanySettingsAsync();

  return (
    <>
      <PageHero
        eyebrow="Governance & Assurance"
        title="Standards That Protect Institutional Trust"
        lead="How Hadala Nig Ltd safeguards quality, safety, supply-chain traceability, and ethical accountability across every mandate."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-8 md:grid-cols-2">
          {FRAMEWORKS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col border border-hairline bg-canvas p-8 lg:p-10"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center bg-mist text-cerulean">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-body">
                  {item.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-sm text-slate-body">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cerulean" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
