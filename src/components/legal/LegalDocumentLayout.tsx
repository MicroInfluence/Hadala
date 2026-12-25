import { PageHero } from "@/components/layout/PageHero";

interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocumentLayoutProps {
  eyebrow: string;
  title: string;
  lead: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalDocumentLayout({
  eyebrow,
  title,
  lead,
  lastUpdated,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        meta={`Last updated: ${lastUpdated}`}
      />
      <section className="bg-canvas py-16 lg:py-20">
        <div className="container-arch max-w-4xl">
          <div className="divide-y divide-hairline border border-hairline bg-canvas">
            {sections.map((section) => (
              <article key={section.heading} className="p-6 sm:p-8 lg:p-10">
                <h2 className="text-xl font-semibold text-ink">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-body">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-3 list-disc space-y-2 pl-5">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
