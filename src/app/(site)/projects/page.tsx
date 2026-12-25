import { PageHero } from "@/components/layout/PageHero";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { GalleryShowcase } from "@/components/projects/GalleryShowcase";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { getCompanySettingsAsync, listProjectsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects and Gallery",
  description:
    "Executed contracts for NPF, BCDA, and AUDA-NEPAD alongside the official Hadala Nig Ltd vehicle delivery gallery.",
};

export default async function ProjectsPage() {
  const [company, projects] = await Promise.all([
    getCompanySettingsAsync(),
    listProjectsAsync(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio and Gallery"
        title="Executed Contracts and Delivery Gallery"
        lead="Completed institutional mandates and real fleet delivery photography from Hadala Nig Ltd."
      />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="container-arch">
          <ProjectsFilterGrid projects={projects} />
        </div>
      </section>

      <section className="border-t border-hairline bg-surface/60 py-16 lg:py-24">
        <div className="container-arch">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
              Official Gallery
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Vehicle Deliveries and Fleet Inspection
            </h2>
            <p className="mt-2 text-sm text-slate-body">
              Select any photograph to view full size.
            </p>
          </div>
          <GalleryShowcase photos={GALLERY_PHOTOS} />
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
