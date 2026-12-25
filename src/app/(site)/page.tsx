import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroMonument } from "@/components/sections/HeroMonument";
import { ClientsStrip } from "@/components/sections/ClientsStrip";
import { MandateMetrics } from "@/components/sections/MandateMetrics";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesMatrix } from "@/components/sections/ServicesMatrix";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { getCompanySettingsAsync, listProjectsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [company, projects] = await Promise.all([
    getCompanySettingsAsync(),
    listProjectsAsync(),
  ]);
  const verifiedPreview = projects.filter((p) => p.verified).slice(0, 3);
  const featured = verifiedPreview.length > 0 ? verifiedPreview : projects.slice(0, 3);

  return (
    <>
      <HeroMonument />
      <ClientsStrip />
      <MandateMetrics />
      <StatsBar />
      <ServicesMatrix />

      {/* Executed Contracts Preview */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
                Executed Contracts
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Verified Portfolio Highlights
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cerulean hover:text-cerulean-hover"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featured.map((item) => (
              <article
                key={item.id}
                className="flex flex-col border border-hairline bg-canvas"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-petrol/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-mist">
                    {item.code}
                  </span>
                  {item.verified && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-cerulean px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified Contract
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-cerulean">
                    {item.client || item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                    {item.scopeSummary}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/services/${item.serviceSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:text-cerulean"
                    >
                      Related Division
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
