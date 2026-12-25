"use client";

import { useState } from "react";
import type { CompanyProfileConfig } from "@/config/company";

interface AdminSettingsTabProps {
  settings: CompanyProfileConfig;
  onSaved: (settings: CompanyProfileConfig) => void;
}

export function AdminSettingsTab({ settings, onSaved }: AdminSettingsTabProps) {
  const [form, setForm] = useState<CompanyProfileConfig>(settings);
  const [settingsMsg, setSettingsMsg] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      message?: string;
      settings?: CompanyProfileConfig;
    };
    if (!res.ok || !data.ok || !data.settings) {
      setSettingsMsg(data.message ?? "Could not save settings.");
      return;
    }
    onSaved(data.settings);
    setSettingsMsg("Live corporate settings updated.");
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");
    const res = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = (await res.json()) as { ok?: boolean; message?: string };
    setPwMsg(data.message ?? (res.ok ? "Password updated." : "Update failed."));
    if (res.ok) {
      setCurrentPassword("");
      setNewPassword("");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSaveSettings}
        className="border border-hairline bg-canvas p-6 sm:p-8 lg:col-span-7"
      >
        <h2 className="border-b border-hairline pb-4 text-lg font-semibold text-ink">
          Live Corporate Profile
        </h2>
        {settingsMsg && (
          <p className="mt-4 bg-mist px-4 py-2.5 text-sm text-ink">{settingsMsg}</p>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Legal Name
            </label>
            <input
              type="text"
              value={form.legalName}
              onChange={(e) => setForm({ ...form, legalName: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Former Name
            </label>
            <input
              type="text"
              value={form.formerName}
              onChange={(e) => setForm({ ...form, formerName: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              CAC RC Number (Optional)
            </label>
            <input
              type="text"
              placeholder="Leave blank until confirmed"
              value={form.rcNumber}
              onChange={(e) => setForm({ ...form, rcNumber: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Primary Phone
            </label>
            <input
              type="text"
              value={form.phonePrimary}
              onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Secondary Phone
            </label>
            <input
              type="text"
              value={form.phoneSecondary}
              onChange={(e) => setForm({ ...form, phoneSecondary: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              MD / Leadership Name (Optional)
            </label>
            <input
              type="text"
              value={form.leadershipName}
              onChange={(e) => setForm({ ...form, leadershipName: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Leadership Title (Optional)
            </label>
            <input
              type="text"
              value={form.leadershipTitle}
              onChange={(e) => setForm({ ...form, leadershipTitle: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              LinkedIn URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/company/..."
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 bg-petrol px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-cerulean"
        >
          Save Settings
        </button>
      </form>

      <form
        onSubmit={handleChangePassword}
        className="h-fit border border-hairline bg-canvas p-6 sm:p-8 lg:col-span-5"
      >
        <h2 className="border-b border-hairline pb-4 text-lg font-semibold text-ink">
          Change Admin Password
        </h2>
        {pwMsg && (
          <p className="mt-4 bg-mist px-4 py-2.5 text-sm text-ink">{pwMsg}</p>
        )}
        <div className="mt-5 space-y-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-muted">
              New Password (min 10 chars)
            </label>
            <input
              type="password"
              required
              minLength={10}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1 w-full border border-hairline-strong px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-6 bg-petrol px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-cerulean"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
