import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RfqForm } from "@/components/forms/RfqForm";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact",
  description:
    "Contact Hadala Nig Ltd in Wuse 2, Abuja for proposals, tenders, and consultations.",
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
        eyebrow="Contact"
        title="Speak With Our Abuja Office"
        lead="Send a proposal request, tender reference, or consultation brief."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <RfqForm defaultSubject={params.service} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-hairline bg-surface p-8">
              <h2 className="text-xl font-bold text-ink">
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
          </aside>
        </div>
      </section>
    </>
  );
}
