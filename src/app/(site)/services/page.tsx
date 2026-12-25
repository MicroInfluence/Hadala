import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { SERVICES } from "@/data/services";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services",
  description:
    "Comprehensive Vehicle Solutions, General Consultancies, and General Contracting Services by Hadala Nig Ltd.",
};

export default async function ServicesPage() {
  const company = await getCompanySettingsAsync();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Solutions Across Fleet, Advisory, and Contracting"
        lead="Dedicated coordination, transparent documentation, and accountable delivery across three core divisions."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch space-y-16">
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-surface lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cerulean">
                  {service.shortTitle}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-body">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-body sm:grid-cols-2">
                  {service.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="border-l-2 border-cerulean/40 pl-3">
                      {cap}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="text-sm font-semibold text-ink hover:text-cerulean"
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
