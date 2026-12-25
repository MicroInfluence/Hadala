import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RfqForm } from "@/components/forms/RfqForm";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact & Tenders",
  description:
    "Contact Hadala Nig Ltd in Wuse 2, Abuja, FCT for fleet procurement proposals, consultancy engagements, and general contracting tenders.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [company, params] = await Promise.all([
    getCompanySettingsAsync(),
    searchParams,
  ]);

  return (
    <>
      <PageHero
        eyebrow="Contact & Procurement Desk"
        title="Initiate a Proposal, Tender, or Consultation"
        lead="Submit your mandate details directly to our Abuja corporate office. Every inquiry receives a tracked reference code."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <RfqForm defaultSubject={params.service} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-hairline bg-surface p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cerulean">
                Abuja Headquarters
              </p>
              <h2 className="mt-2 text-xl font-bold text-ink">
                {company.legalName}
              </h2>
              <p className="mt-1 text-xs text-slate-muted">
                Formerly {company.formerName}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-body">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                  <span>
                    {company.address}
                    <br />
                    {company.cityState}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                  <div className="space-y-1">
                    <a
                      href={`tel:${company.phonePrimary.replace(/\s+/g, "")}`}
                      className="block font-medium text-ink hover:text-cerulean"
                    >
                      {company.phonePrimary}
                    </a>
                    {company.phoneSecondary && (
                      <a
                        href={`tel:${company.phoneSecondary.replace(/\s+/g, "")}`}
                        className="block font-medium text-ink hover:text-cerulean"
                      >
                        {company.phoneSecondary}
                      </a>
                    )}
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-cerulean" />
                  <a
                    href={`mailto:${company.email}`}
                    className="font-medium text-ink hover:text-cerulean"
                  >
                    {company.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                  <span>{company.officeHours}</span>
                </li>
              </ul>
            </div>

            <div className="border border-petrol bg-petrol p-7 text-white">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-horizon">
                Institutional Notice
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist/85">
                For formal government tender invitations requiring hard-copy
                pre-qualification packs or CAC/tax clearance dossiers, reference
                your lot number in the form or call our Wuse 2 desk directly.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
