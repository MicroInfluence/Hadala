import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
        404 | Page Not Found
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Page not found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-body">
        Return to the Hadala Nig Ltd homepage to view our services, executed
        projects, or contact desk.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full border border-hairline-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-cerulean hover:text-cerulean"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
