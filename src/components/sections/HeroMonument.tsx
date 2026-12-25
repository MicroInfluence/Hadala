import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroMonument() {
  return (
    <section className="bg-canvas pt-14 pb-12 lg:pt-20 lg:pb-16">
      <div className="container-arch">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[58px]">
              Vehicle Supply, Advisory, and Contracting Across Nigeria.
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base leading-relaxed text-slate-body">
              Headquartered in Wuse 2, Abuja, Hadala Nig Ltd (formerly E.T.A
              Global Projects Ltd) supports government agencies, multilateral
              bodies, and private enterprises.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-cerulean px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cerulean-hover"
              >
                Request a Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="text-sm font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-cerulean hover:decoration-cerulean"
              >
                Explore Projects
              </Link>
            </div>
          </div>
        </div>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-lg bg-surface lg:mt-14 lg:aspect-[21/9]">
          <Image
            src="/images/hero/hadala-hero.jpg"
            alt="Executive fleet operating in Abuja business district"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
