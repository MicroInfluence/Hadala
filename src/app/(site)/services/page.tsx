import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { SERVICES } from "@/data/services";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services & Capabilities",
  description:
    "Explore Hadala Nig Ltd's three core divisions: Comprehensive Vehicle Solutions, General Consultancies, and General Contracting Services.",
};

export default async function ServicesPage() {
  const company = await getCompanySettingsAsync();

  return (
    <>
      <PageHero
        eyebrow="Capabilities Directory"
        title="Integrated Solutions Across Fleet, Advisory & Contracting"
        lead="Every division operates with dedicated technical coordination, transparent documentation, and single-point executive accountability."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch space-y-12">
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 border border-hairline bg-canvas lg:grid-cols-12"
            >
              <div
                className={`relative min-h-[280px] bg-surface lg:col-span-5 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 bg-petrol/90 px-3 py-1 font-mono text-xs font-semibold text-mist">
                  DIVISION {service.number}
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
                  {service.shortTitle}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-body sm:text-base">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-hairline pt-6 text-xs text-slate-body sm:grid-cols-2">
                  {service.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-cerulean" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-petrol px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean"
                  >
                    Full Division Overview
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center border border-hairline-strong px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cerulean hover:text-cerulean"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
