import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroMonument() {
  return (
    <section className="relative overflow-hidden bg-petrol text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hadala-hero.jpg"
          alt="Executive SUV fleet along Abuja commercial boulevard"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right sm:object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(8,36,51,0.92) 0%, rgba(14,107,138,0.68) 52%, rgba(11,31,42,0.30) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,31,42,0.18) 0%, rgba(11,31,42,0.0) 55%, rgba(11,31,42,0.45) 100%)",
          }}
        />
      </div>

      <div className="container-arch relative flex min-h-[500px] items-center py-20 lg:min-h-[600px] lg:py-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[58px]">
            Vehicle Supply, Advisory, and Contracting Across Nigeria.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-mist/90 sm:text-lg">
            Hadala Nig Ltd, formerly E.T.A Global Projects Ltd, based in Abuja.
          </p>
          <div className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-canvas px-6 py-3.5 text-sm font-semibold text-petrol transition-colors hover:bg-mist"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
