import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Standards",
  description:
    "Quality assurance, fleet traceability, field safety, and ethical practices at Hadala Nig Ltd.",
};

const FRAMEWORKS = [
  {
    title: "Quality Assurance",
    description:
      "Documented inspection gates from vehicle provenance checks to material approval and commissioning logs on civil projects.",
    points: [
      "Pre-dispatch mechanical and safety checklists",
      "Material compliance on borehole and civil works",
      "Close-out documentation ready for client review",
    ],
  },
  {
    title: "Fleet Traceability",
    description:
      "Structured vehicle sourcing that verifies specification alignment, chassis integrity, and authorized supply channels.",
    points: [
      "VIN-traceable inspection records per unit",
      "Alignment with agency tender specifications",
      "Complete statutory and handover files",
    ],
  },
  {
    title: "Field Safety",
    description:
      "Supervised site execution protecting workers, host communities, and finished water or civil infrastructure.",
    points: [
      "Disciplined mobilization and hazard awareness",
      "Respectful host-community coordination",
      "Practical operator handover guidance",
    ],
  },
  {
    title: "Ethical Conduct",
    description:
      "Transparent pricing, fair procurement practices, and strict confidentiality across advisory and contracting mandates.",
    points: [
      "Compliance with Nigerian procurement ethics",
      "Confidential handling of tender documents",
      "Single-point delivery accountability",
    ],
  },
];

export default async function StandardsPage() {
  const company = await getCompanySettingsAsync();

  return (
    <>
      <PageHero
        eyebrow="Standards"
        title="Quality, Safety, and Ethics"
        lead="How Hadala Nig Ltd protects institutional trust across every mandate."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-8 md:grid-cols-2">
          {FRAMEWORKS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-hairline bg-surface p-8 lg:p-10"
            >
              <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-body">
                {item.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-sm text-slate-body">
                {item.points.map((pt) => (
                  <li key={pt} className="border-l-2 border-cerulean/40 pl-3">
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
