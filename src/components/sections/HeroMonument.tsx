import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Building2 } from "lucide-react";

export function HeroMonument() {
  return (
    <section className="relative overflow-hidden bg-petrol text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hadala-hero.jpg"
          alt="Modern Abuja commercial district with executive SUV fleet"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-petrol/95 via-petrol/82 to-petrol/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol/90 via-transparent to-petrol/30" />
      </div>

      <div className="container-arch relative flex min-h-[600px] flex-col justify-between py-20 lg:min-h-[680px] lg:py-24">
        <div className="max-w-3xl pt-4 lg:pt-8">
          <div className="inline-flex items-center gap-2 border border-horizon/40 bg-petrol-elevated/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 bg-horizon" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mist">
              Hadala Nig Ltd • Formerly E.T.A Global Projects Ltd
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Institutional Fleet Supply. Strategic Advisory. Turnkey Delivery.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist/90 sm:text-lg">
            A trusted Abuja-headquartered enterprise executing vehicle
            procurement, capacity-building consultancies, and public-sector
            contracting for leading Nigerian and continental institutions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-cerulean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-horizon"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/30 bg-petrol/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>

        {/* Bottom Credibility Rail */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
          <div className="flex items-start gap-3 bg-petrol/85 px-5 py-4 backdrop-blur-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-horizon" />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist/70">
                Corporate Headquarters
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                Wuse 2, Abuja, FCT
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-petrol/85 px-5 py-4 backdrop-blur-sm">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-horizon" />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist/70">
                Verified Institutional Clients
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                NPF • BCDA • AUDA-NEPAD
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-petrol/85 px-5 py-4 backdrop-blur-sm">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-horizon" />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist/70">
                Delivery Standard
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                Quality, Integrity & Ethics
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
