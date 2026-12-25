import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getCompanySettingsAsync, listProjectsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const [company, projects] = await Promise.all([
    getCompanySettingsAsync(),
    listProjectsAsync(),
  ]);
  const relatedProject =
    projects.find((p) => p.id === service.relatedProjectId) ??
    projects.find((p) => p.serviceSlug === service.slug && p.verified);

  return (
    <>
      <PageHero
        eyebrow={service.shortTitle}
        title={service.title}
        lead={service.tagline}
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-muted hover:text-cerulean"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <h2 className="mt-10 text-2xl font-bold text-ink">Overview</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-body">
                {service.description}
              </p>

              <h3 className="mt-10 text-xl font-semibold text-ink">
                Capabilities
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="rounded-lg border border-hairline bg-surface p-4 text-sm text-ink"
                  >
                    {cap}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xl font-semibold text-ink">
                Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
                {service.deliverables.map((item) => (
                  <li key={item} className="border-l-2 border-cerulean/50 pl-3.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-8 lg:col-span-5">
              <div className="rounded-lg border border-hairline bg-petrol p-8 text-white">
                <h3 className="text-xl font-bold">Request a Proposal</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist/85">
                  Share your requirements or tender reference with our Abuja
                  desk.
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-canvas px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-mist"
                >
                  Inquire About {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-lg border border-hairline bg-surface p-7">
                <h3 className="text-lg font-semibold text-ink">
                  Quality Standards
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-body">
                  {service.qualityStandards.map((std) => (
                    <li key={std} className="border-l-2 border-cerulean/40 pl-3">
                      {std}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-hairline bg-canvas p-7">
                <h3 className="text-lg font-semibold text-ink">
                  Typical Clients
                </h3>
                <ul className="mt-4 divide-y divide-hairline text-sm text-slate-body">
                  {service.typicalClients.map((client) => (
                    <li key={client} className="py-2.5">
                      {client}
                    </li>
                  ))}
                </ul>
              </div>

              {relatedProject && (
                <div className="overflow-hidden rounded-lg border border-hairline bg-canvas">
                  <div className="relative aspect-[16/10] w-full bg-surface">
                    <Image
                      src={relatedProject.image}
                      alt={relatedProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                      {relatedProject.client}
                    </p>
                    <h4 className="mt-1.5 text-base font-semibold text-ink">
                      {relatedProject.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-body">
                      {relatedProject.scopeSummary}
                    </p>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
