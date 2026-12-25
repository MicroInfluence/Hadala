import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import {
  ABOUT_COMMITMENT,
  ABOUT_INTRO,
  BOARD_DIRECTORS,
  CORE_PILLARS,
  VERIFIED_CLIENTS,
  WHAT_SETS_US_APART,
} from "@/config/company";
import { getCompanySettingsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About",
  description:
    "About Hadala Nig Ltd, formerly E.T.A Global Projects Ltd. Vision, values, commitment, and leadership team.",
};

export default async function AboutPage() {
  const company = await getCompanySettingsAsync();

  const factRows: { label: string; value: string }[] = [
    { label: "Legal Entity", value: company.legalName },
    { label: "Formerly Known As", value: company.formerName },
    ...(company.rcNumber ? [{ label: "CAC Registration", value: company.rcNumber }] : []),
    ...(company.leadershipName
      ? [
          {
            label: company.leadershipTitle || "Leadership",
            value: company.leadershipName,
          },
        ]
      : []),
    { label: "Headquarters", value: `${company.address}, ${company.cityState}` },
    {
      label: "Core Divisions",
      value: "Vehicle Solutions, General Consultancies, and General Contracting",
    },
    { label: "Office Hours", value: company.officeHours },
    { label: "Contact", value: `${company.phonePrimary} | ${company.email}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Hadala Nig Ltd"
        lead={ABOUT_INTRO}
      />

      {/* Vision and Commitment */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-body">
                {company.vision}
              </p>
            </div>

            <div className="border-l-2 border-cerulean pl-5">
              <h3 className="text-base font-semibold text-ink">
                Our Commitment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {ABOUT_COMMITMENT}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
              >
                View Gallery and Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/leadership"
                className="text-sm font-semibold text-ink hover:text-cerulean"
              >
                Meet Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-surface">
              <Image
                src="/images/about/abuja-hq.jpg"
                alt="Abuja business district"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-slate-muted">
              Wuse 2, Abuja, FCT, Nigeria
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-arch">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What Sets Us Apart
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {WHAT_SETS_US_APART.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-hairline bg-canvas p-7"
              >
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                  {item.summary}
                </p>
                <Link
                  href={item.href}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cerulean hover:text-ink"
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-canvas py-16 lg:py-20">
        <div className="container-arch">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Our Values
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-cerulean pt-5">
                <h3 className="text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-arch">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Meet Our Team
              </h2>
              <p className="mt-2 text-sm text-slate-body">
                The leadership driving Hadala Nig Ltd.
              </p>
            </div>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cerulean hover:text-ink"
            >
              Leadership Page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BOARD_DIRECTORS.map((member) => (
              <article key={member.name} className="flex flex-col">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-surface-alt">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Details & Clients */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Corporate Details
            </h2>
            <dl className="mt-6 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-canvas">
              {factRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-muted">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Selected Clients
            </h2>
            <div className="mt-6 space-y-4">
              {VERIFIED_CLIENTS.map((client) => (
                <div
                  key={client.acronym}
                  className="flex items-center gap-4 rounded-2xl border border-hairline bg-surface p-5"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {client.name} ({client.acronym})
                    </p>
                    <p className="mt-0.5 text-xs text-slate-body">
                      {client.engagement}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
