"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Database, Inbox, LogOut, Settings } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import type { CompanyProfileConfig } from "@/config/company";
import type { RepresentativeProject } from "@/data/projects";
import type {
  DbHealthStatus,
  InquirySummaryCounts,
  RfqInquiryRow,
} from "@/lib/db";
import { AdminInquiriesTab } from "@/components/admin/AdminInquiriesTab";
import { AdminProjectsTab } from "@/components/admin/AdminProjectsTab";
import { AdminSettingsTab } from "@/components/admin/AdminSettingsTab";

interface AdminDashboardClientProps {
  user: { name: string; email: string; role: string };
  initialInquiries: RfqInquiryRow[];
  initialCounts: InquirySummaryCounts;
  initialProjects: RepresentativeProject[];
  initialSettings: CompanyProfileConfig;
  health: DbHealthStatus;
}

type TabKey = "inquiries" | "projects" | "settings";

export function AdminDashboardClient({
  user,
  initialInquiries,
  initialCounts,
  initialProjects,
  initialSettings,
  health,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("inquiries");
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [counts, setCounts] = useState(initialCounts);
  const [projects, setProjects] = useState(initialProjects);
  const [settings, setSettings] = useState(initialSettings);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const tabs: { key: TabKey; label: string; icon: typeof Inbox }[] = [
    { key: "inquiries", label: `Inquiries (${counts.total})`, icon: Inbox },
    { key: "projects", label: `Projects (${projects.length})`, icon: Briefcase },
    { key: "settings", label: "Settings & Security", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-hairline bg-petrol text-white">
        <div className="container-arch flex h-18 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo variant="dark" compact href="/" />
            <span className="hidden border-l border-white/20 pl-4 font-mono text-[11px] uppercase tracking-[0.14em] text-horizon sm:inline">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-white">{user.name}</p>
              <p className="text-[11px] text-mist/70">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-mist hover:border-horizon hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container-arch py-8 lg:py-10">
        {/* Health Strip */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-hairline bg-canvas p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
              Database Engine
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-sm font-bold uppercase text-ink">
              <Database className="h-4 w-4 text-cerulean" />
              {health.engine} ({health.connected ? "Online" : "Offline"})
            </p>
          </div>
          <div className="border border-hairline bg-canvas p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
              New Inquiries
            </p>
            <p className="mt-1.5 tabular-nums text-2xl font-bold text-cerulean">
              {counts.new}
            </p>
          </div>
          <div className="border border-hairline bg-canvas p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
              Active Portfolio Items
            </p>
            <p className="mt-1.5 tabular-nums text-2xl font-bold text-ink">
              {projects.length}
            </p>
          </div>
          <div className="border border-hairline bg-canvas p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
              Verified Contracts
            </p>
            <p className="mt-1.5 tabular-nums text-2xl font-bold text-ink">
              {projects.filter((p) => p.verified).length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-hairline pb-4">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  tab === item.key
                    ? "border-petrol bg-petrol text-white"
                    : "border-hairline bg-canvas text-ink hover:border-cerulean hover:text-cerulean"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {tab === "inquiries" && (
          <AdminInquiriesTab
            inquiries={inquiries}
            onUpdate={(nextInquiries, nextCounts) => {
              setInquiries(nextInquiries);
              setCounts(nextCounts);
            }}
          />
        )}

        {tab === "projects" && (
          <AdminProjectsTab projects={projects} onChange={setProjects} />
        )}

        {tab === "settings" && (
          <AdminSettingsTab settings={settings} onSaved={setSettings} />
        )}
      </main>
    </div>
  );
}
