import { PageHero } from "@/components/layout/PageHero";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { TenderCtaBand } from "@/components/sections/TenderCtaBand";
import { getCompanySettingsAsync, listProjectsAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Executed Projects & Capabilities",
  description:
    "Verified contracts delivered for The Nigeria Police Force (NPF), Border Communities Development Agency (BCDA), and African Union Development Agency (AUDA-NEPAD).",
};

export default async function ProjectsPage() {
  const [company, projects] = await Promise.all([
    getCompanySettingsAsync(),
    listProjectsAsync(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio & Track Record"
        title="Executed Contracts & Representative Capability Scopes"
        lead="Verified past mandates are explicitly badged alongside representative capability models illustrating how Hadala Nig Ltd scales delivery across federal, state, and private engagements."
      />

      <section className="bg-canvas py-16 lg:py-24">
        <div className="container-arch">
          <ProjectsFilterGrid projects={projects} />
        </div>
      </section>

      <TenderCtaBand company={company} />
    </>
  );
}
