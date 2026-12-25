import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export function ServicesMatrix() {
  return (
    <section className="border-b border-hairline bg-surface py-16 lg:py-24">
      <div className="container-arch">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cerulean">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Three Integrated Service Divisions
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cerulean hover:text-cerulean-hover"
          >
            Explore All Capabilities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col border border-hairline bg-canvas transition-shadow hover:shadow-[0_14px_36px_rgba(9,30,40,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface-alt">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 bg-petrol/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-mist">
                  DIVISION {service.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-xs text-slate-body">
                  {service.capabilities.slice(0, 3).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-cerulean" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-cerulean hover:text-ink"
                  >
                    Division Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
