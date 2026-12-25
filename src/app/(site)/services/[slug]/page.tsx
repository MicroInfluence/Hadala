import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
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
        eyebrow={`Division ${service.number} • ${service.shortTitle}`}
        title={service.title}
        lead={service.tagline}
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-muted hover:text-cerulean"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Capabilities
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-surface">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <h2 className="mt-10 text-2xl font-bold text-ink">
                Division Overview
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-body sm:text-base">
                {service.description}
              </p>

              <h3 className="mt-10 text-xl font-semibold text-ink">
                Core Capabilities
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 border border-hairline bg-surface p-4 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cerulean" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xl font-semibold text-ink">
                Key Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5 border border-hairline bg-canvas p-6 text-sm text-slate-body">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cerulean" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-8 lg:col-span-5">
              {/* Direct CTA */}
              <div className="border border-petrol bg-petrol p-7 text-white">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-horizon">
                  Engage This Division
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  Request a Tailored Proposal
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/85">
                  Share your technical requirements, quantity, or tender
                  reference directly with our Abuja desk.
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-cerulean px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-horizon"
                >
                  Request a Quote — {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Quality Standards */}
              <div className="border border-hairline bg-surface p-7">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-cerulean" />
                  <h3 className="text-lg font-semibold text-ink">
                    Quality & Compliance
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-body">
                  {service.qualityStandards.map((std) => (
                    <li key={std} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cerulean" />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Typical Clients */}
              <div className="border border-hairline bg-canvas p-7">
                <h3 className="text-lg font-semibold text-ink">
                  Typical Institutional Clients
                </h3>
                <ul className="mt-4 divide-y divide-hairline text-sm text-slate-body">
                  {service.typicalClients.map((client) => (
                    <li key={client} className="py-2.5">
                      {client}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Verified Contract */}
              {relatedProject && (
                <div className="border border-hairline bg-canvas">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline">
                    <Image
                      src={relatedProject.image}
                      alt={relatedProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-cerulean px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                      Verified Contract
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-cerulean">
                      {relatedProject.client}
                    </p>
                    <h4 className="mt-1.5 text-base font-semibold text-ink">
                      {relatedProject.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-body">
                      {relatedProject.scopeSummary}
                    </p>
                    <Link
                      href="/projects"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-cerulean hover:text-ink"
                    >
                      View Portfolio
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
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
