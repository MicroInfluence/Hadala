"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import type {
  InquiryStatus,
  InquirySummaryCounts,
  RfqInquiryRow,
} from "@/lib/db";
import { getServiceTitle } from "@/data/services";

interface AdminInquiriesTabProps {
  inquiries: RfqInquiryRow[];
  onUpdate: (inquiries: RfqInquiryRow[], counts: InquirySummaryCounts) => void;
}

const STATUS_OPTIONS: InquiryStatus[] = [
  "new",
  "in_review",
  "responded",
  "archived",
];

function computeCounts(rows: RfqInquiryRow[]): InquirySummaryCounts {
  const counts: InquirySummaryCounts = {
    total: rows.length,
    new: 0,
    in_review: 0,
    responded: 0,
    archived: 0,
  };
  for (const r of rows) {
    counts[r.status] += 1;
  }
  return counts;
}

export function AdminInquiriesTab({
  inquiries,
  onUpdate,
}: AdminInquiriesTabProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [busyRef, setBusyRef] = useState<string>("");

  const visible =
    statusFilter === "all"
      ? inquiries
      : inquiries.filter((i) => i.status === statusFilter);

  const handleStatusChange = async (
    referenceCode: string,
    status: InquiryStatus
  ) => {
    setBusyRef(referenceCode);
    try {
      const res = await fetch(`/api/admin/inquiries/${referenceCode}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) return;
      const next = inquiries.map((row) =>
        row.referenceCode === referenceCode ? { ...row, status } : row
      );
      onUpdate(next, computeCounts(next));
    } finally {
      setBusyRef("");
    }
  };

  const handleDelete = async (referenceCode: string) => {
    setBusyRef(referenceCode);
    try {
      const res = await fetch(`/api/admin/inquiries/${referenceCode}`, {
        method: "DELETE",
      });
      if (!res.ok) return;
      const next = inquiries.filter((row) => row.referenceCode !== referenceCode);
      onUpdate(next, computeCounts(next));
    } finally {
      setBusyRef("");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {["all", ...STATUS_OPTIONS].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] ${
              statusFilter === st
                ? "border-cerulean bg-cerulean text-white"
                : "border-hairline bg-canvas text-slate-body hover:border-cerulean"
            }`}
          >
            {st.replace("_", " ")}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border border-hairline bg-canvas p-10 text-center text-sm text-slate-muted">
          No inquiries found for the selected filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((row) => (
            <article
              key={row.referenceCode}
              className="border border-hairline bg-canvas p-6"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs font-bold text-cerulean">
                    {row.referenceCode}
                  </span>
                  <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
                    {row.requestMode} • {getServiceTitle(row.serviceSlug)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={row.status}
                    disabled={busyRef === row.referenceCode}
                    onChange={(e) =>
                      void handleStatusChange(
                        row.referenceCode,
                        e.target.value as InquiryStatus
                      )
                    }
                    className="border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold uppercase text-ink"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={busyRef === row.referenceCode}
                    onClick={() => void handleDelete(row.referenceCode)}
                    aria-label="Delete inquiry"
                    className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-slate-muted hover:border-error hover:text-error"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-slate-muted">
                    Contact
                  </p>
                  <p className="font-semibold text-ink">{row.contactName}</p>
                  {row.organizationName && (
                    <p className="text-xs text-slate-body">{row.organizationName}</p>
                  )}
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-slate-muted">
                    Channels
                  </p>
                  <p className="text-xs text-ink">{row.email}</p>
                  {row.phone && <p className="text-xs text-slate-body">{row.phone}</p>}
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-slate-muted">
                    Submitted
                  </p>
                  <p className="text-xs text-slate-body">
                    {new Date(row.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="mt-4 border-l-2 border-cerulean bg-surface p-4 text-sm leading-relaxed text-slate-body whitespace-pre-wrap">
                {row.projectBrief}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
