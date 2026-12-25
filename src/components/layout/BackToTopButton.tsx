"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-mist transition-colors hover:border-horizon hover:text-white"
    >
      Back to Top
      <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );
}
