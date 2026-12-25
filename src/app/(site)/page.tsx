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

  return (
    <>
      <HeroMonument />
      <ClientsStrip />
      <ServicesMatrix />
      <MandateMetrics />

      {/* Executed Contracts Preview */}
      <section className="bg-canvas pt-20 pb-6 lg:pt-24">
        <div className="container-arch">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
                Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Executed Contracts
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cerulean hover:text-ink"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {featured.map((item) => (
              <article key={item.id} className="flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                  {item.client || item.category}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {item.scopeSummary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
