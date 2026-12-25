import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroMonument() {
  return (
    <section className="bg-canvas py-12 lg:py-20">
      <div className="container-arch grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
            Hadala Nig Ltd
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            Vehicle Supply, Advisory, and Contracting Across Nigeria.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-body">
            Headquartered in Wuse 2, Abuja, Hadala Nig Ltd (formerly E.T.A
            Global Projects Ltd) supports government agencies, multilateral
            bodies, and private enterprises with reliable delivery.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-cerulean px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cerulean-hover"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-cerulean"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-surface shadow-[0_24px_60px_rgba(9,30,40,0.12)] lg:aspect-[5/4]">
            <Image
              src="/images/hero/hadala-hero.jpg"
              alt="Executive fleet operating in Abuja business district"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
