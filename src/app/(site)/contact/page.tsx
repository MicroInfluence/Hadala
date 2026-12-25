import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RfqForm } from "@/components/forms/RfqForm";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact",
  description:
    "Contact Hadala Nig Ltd in Wuse 2, Abuja for vehicle supply, consultancies, and general contracts.",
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
        title="Get in Touch"
        lead="Send a message or reach our Abuja office directly."
      />

      <section className="bg-canvas py-12 lg:py-16">
        <div className="container-arch grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <RfqForm defaultSubject={params.service} />
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-hairline bg-surface p-6">
              <h2 className="text-xl text-ink">{company.legalName}</h2>

              <ul className="mt-4 space-y-3 text-sm text-slate-body">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                  <span>
                    {company.address}, {company.cityState}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                  <div className="space-y-0.5">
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
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-cerulean" />
                  <a
                    href={`mailto:${company.email}`}
                    className="font-medium text-ink hover:text-cerulean"
                  >
                    {company.email}
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
