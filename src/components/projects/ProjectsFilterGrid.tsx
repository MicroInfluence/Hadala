"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import type { RepresentativeProject } from "@/data/projects";

const FILTERS = [
  { key: "all", label: "All Records" },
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
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              active === filter.key
                ? "border-petrol bg-petrol text-white"
                : "border-hairline bg-canvas text-ink hover:border-cerulean hover:text-cerulean"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col border border-hairline bg-canvas"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-petrol/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-mist">
                {item.code}
              </span>
              {item.verified ? (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-cerulean px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified Contract
                </span>
              ) : (
                <span className="absolute top-3 right-3 bg-canvas/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-steel">
                  Representative Scope
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-cerulean">
                  {item.category}
                </span>
                {item.location && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-muted">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 text-lg font-semibold text-ink">
                {item.title}
              </h3>
              {item.client && (
                <p className="mt-1 text-xs font-semibold text-steel">
                  Client: {item.client}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-slate-body">
                {item.scopeSummary}
              </p>

              <div className="mt-5 border-t border-hairline pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
                  Deliverables
                </p>
                <p className="mt-1 text-xs text-ink">
                  {item.deliverablesHighlight}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-5">
                <span className="text-[11px] font-medium text-slate-muted">
                  {item.status}
                </span>
                <Link
                  href={`/services/${item.serviceSlug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-cerulean hover:text-ink"
                >
                  Division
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
