"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RepresentativeProject } from "@/data/projects";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "vehicle-solutions", label: "Vehicle Solutions" },
  { key: "general-consultancies", label: "General Consultancies" },
  { key: "general-contracts", label: "General Contracts" },
] as const;

export function ProjectsFilterGrid({
  projects,
}: {
  projects: RepresentativeProject[];
}) {
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.serviceSlug === active);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-6">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActive(filter.key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              active === filter.key
                ? "bg-petrol text-white"
                : "border border-hairline bg-canvas text-ink hover:border-cerulean hover:text-cerulean"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.id} className="flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex flex-1 flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cerulean">
                {item.category}
                {item.location ? `, ${item.location}` : ""}
              </p>

              <h3 className="mt-2 text-lg font-semibold text-ink">
                {item.title}
              </h3>

              {item.client && (
                <p className="mt-1 text-xs font-medium text-steel">
                  {item.client}
                </p>
              )}

              <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                {item.scopeSummary}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-hairline pt-4 mt-5 text-xs">
                <span className="text-slate-muted">
                  {item.verified ? item.status : "Capability Scope"}
                </span>
                <Link
                  href={`/services/${item.serviceSlug}`}
                  className="inline-flex items-center gap-1 font-semibold text-cerulean hover:text-ink"
                >
                  Service
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
