"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import type { RepresentativeProject } from "@/data/projects";

interface AdminProjectsTabProps {
  projects: RepresentativeProject[];
  onChange: (projects: RepresentativeProject[]) => void;
}

export function AdminProjectsTab({ projects, onChange }: AdminProjectsTabProps) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("PRJ-07");
  const [client, setClient] = useState("");
  const [serviceSlug, setServiceSlug] = useState<
    "vehicle-solutions" | "general-consultancies" | "general-contracts"
  >("vehicle-solutions");
  const [location, setLocation] = useState("");
  const [sector, setSector] = useState("Public Sector");
  const [scopeSummary, setScopeSummary] = useState("");
  const [deliverablesHighlight, setDeliverablesHighlight] = useState("");
  const [status, setStatus] = useState("Completed");
  const [verified, setVerified] = useState(true);
  const [message, setMessage] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const categoryMap = {
      "vehicle-solutions": "Vehicle Solutions",
      "general-consultancies": "General Consultancies",
      "general-contracts": "General Contracts",
    };
    const imageMap = {
      "vehicle-solutions": "/images/services/vehicle-solutions.jpg",
      "general-consultancies": "/images/services/general-consultancies.jpg",
      "general-contracts": "/images/projects/bcda-borehole-edo.jpg",
    };

    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        title,
        client,
        category: categoryMap[serviceSlug],
        serviceSlug,
        sector,
        location,
        scopeSummary,
        deliverablesHighlight,
        status,
        verified,
        image: imageMap[serviceSlug],
      }),
    });

    const data = (await res.json()) as {
      ok?: boolean;
      message?: string;
      project?: RepresentativeProject;
    };

    if (!res.ok || !data.ok || !data.project) {
      setMessage(data.message ?? "Could not create project.");
      return;
    }

    onChange([data.project, ...projects]);
    setTitle("");
    setClient("");
    setScopeSummary("");
    setDeliverablesHighlight("");
    setMessage("Project added to live portfolio.");
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (!res.ok) return;
    onChange(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleCreate}
        className="border border-hairline bg-canvas p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 border-b border-hairline pb-4">
          <Plus className="h-4 w-4 text-cerulean" />
          <h2 className="text-lg font-semibold text-ink">
            Add Portfolio Project
          </h2>
        </div>

        {message && (
          <p className="mt-4 bg-mist px-4 py-2.5 text-sm text-ink">{message}</p>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Code (e.g. PRJ-07)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm sm:col-span-2"
          />
          <input
            type="text"
            placeholder="Client / Agency"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          />
          <select
            value={serviceSlug}
            onChange={(e) =>
              setServiceSlug(
                e.target.value as
                  | "vehicle-solutions"
                  | "general-consultancies"
                  | "general-contracts"
              )
            }
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          >
            <option value="vehicle-solutions">Vehicle Solutions</option>
            <option value="general-consultancies">General Consultancies</option>
            <option value="general-contracts">General Contracts</option>
          </select>
          <input
            type="text"
            placeholder="Location (e.g. Abuja, FCT)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Status (e.g. Completed)"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm"
          />
          <label className="flex items-center gap-2 px-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={verified}
              onChange={(e) => setVerified(e.target.checked)}
              className="h-4 w-4 accent-cerulean"
            />
            Verified Contract
          </label>
          <input
            type="text"
            required
            placeholder="Key Deliverables Highlight"
            value={deliverablesHighlight}
            onChange={(e) => setDeliverablesHighlight(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
          />
          <textarea
            rows={3}
            required
            placeholder="Scope summary..."
            value={scopeSummary}
            onChange={(e) => setScopeSummary(e.target.value)}
            className="border border-hairline-strong px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
          />
        </div>

        <button
          type="submit"
          className="mt-5 bg-petrol px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-cerulean"
        >
          Save Project
        </button>
      </form>

      <div className="divide-y divide-hairline border border-hairline bg-canvas">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-cerulean">
                  {p.code}
                </span>
                {p.verified && (
                  <span className="inline-flex items-center gap-1 bg-mist px-2 py-0.5 text-[10px] font-semibold uppercase text-cerulean">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-ink">{p.title}</p>
              <p className="text-xs text-slate-muted">
                {p.client} • {p.category} • {p.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(p.id)}
              aria-label={`Delete ${p.title}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline text-slate-muted hover:border-error hover:text-error"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
