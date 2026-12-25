import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export function ServicesMatrix() {
  return (
    <section className="bg-canvas py-16 lg:py-24">
      <div className="container-arch">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <h2 className="text-3xl text-ink sm:text-4xl">Core Divisions</h2>
          <Link
            href="/services"
            className="text-sm font-medium text-cerulean hover:text-ink"
          >
            All Services
          </Link>
        </div>

        <div className="divide-y divide-cerulean/20 border-y border-cerulean/20">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group -mx-4 grid grid-cols-1 items-center gap-6 px-4 py-8 transition-colors hover:bg-mist/25 md:grid-cols-12 md:gap-8"
            >
              <Link
                href={`/services/${service.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface md:col-span-4"
              >
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="md:col-span-6">
                <h3 className="text-2xl text-ink sm:text-[28px]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-cerulean"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-body sm:text-base">
                  {service.summary}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cerulean hover:text-ink"
                >
                  View division
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
