import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export function ServicesMatrix() {
  return (
    <section className="bg-canvas py-20 lg:py-24">
      <div className="container-arch">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
              Services
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Three Core Divisions
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cerulean hover:text-ink"
          >
            All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.slug} className="group flex flex-col">
              <Link
                href={`/services/${service.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface"
              >
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <h3 className="mt-5 text-xl font-semibold text-ink">
                <Link
                  href={`/services/${service.slug}`}
                  className="hover:text-cerulean"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {service.summary}
              </p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cerulean hover:text-ink"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
