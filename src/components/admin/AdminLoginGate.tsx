"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export function AdminLoginGate() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message ?? "Invalid credentials.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-petrol px-6 py-12">
      <div className="w-full max-w-md border border-white/15 bg-canvas p-8 shadow-2xl sm:p-10">
        <div className="flex items-center justify-between border-b border-hairline pb-6">
          <Logo variant="light" compact href="" />
          <span className="inline-flex items-center gap-1.5 bg-mist px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-cerulean">
            <Lock className="h-3 w-3" />
            Admin
          </span>
        </div>

        <h1 className="mt-6 text-2xl font-bold text-ink">
          Corporate Management Console
        </h1>
        <p className="mt-2 text-sm text-slate-body">
          Sign in to manage client inquiries, executed projects, and live
          corporate settings.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-hairline-strong px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-steel"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-hairline-strong px-4 py-3 text-sm text-ink focus:border-cerulean focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-petrol px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
