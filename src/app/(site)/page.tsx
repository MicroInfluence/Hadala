import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroMonument } from "@/components/sections/HeroMonument";
import { ClientsStrip } from "@/components/sections/ClientsStrip";
import { ServicesMatrix } from "@/components/sections/ServicesMatrix";
import { MandateMetrics } from "@/components/sections/MandateMetrics";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { getCompanySettingsAsync, listProjectsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [company, projects] = await Promise.all([
    getCompanySettingsAsync(),
    listProjectsAsync(),
  ]);
  const verifiedPreview = projects.filter((p) => p.verified).slice(0, 3);
  const featured =
    verifiedPreview.length > 0 ? verifiedPreview : projects.slice(0, 3);
  const [leadProject, ...secondaryProjects] = featured;

  return (
    <>
      <HeroMonument />
      <ClientsStrip />
      <ServicesMatrix />
      <MandateMetrics />

      {/* Asymmetric Executed Contracts Feature */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <h2 className="text-3xl text-ink sm:text-4xl">
              Executed Contracts
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cerulean hover:text-ink"
            >
              View Projects and Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {leadProject && (
            <div className="grid grid-cols-1 gap-10 border-t border-hairline pt-8 lg:grid-cols-12 lg:gap-12">
              <article className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface">
                  <Image
                    src={leadProject.image}
                    alt={leadProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                  {leadProject.client}
                </p>
                <h3 className="mt-2 text-2xl text-ink sm:text-3xl">
                  {leadProject.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-body sm:text-base">
                  {leadProject.scopeSummary}
                </p>
              </article>

              <div className="flex flex-col divide-y divide-hairline lg:col-span-5">
                {secondaryProjects.map((item) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-5 py-6 first:pt-0 sm:grid-cols-5 sm:items-center"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface sm:col-span-2">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 180px"
                        className="object-cover"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cerulean">
                        {item.client}
                      </p>
                      <h3 className="mt-1.5 text-xl leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-body">
                        {item.scopeSummary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
