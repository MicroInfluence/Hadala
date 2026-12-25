import { COMPANY, CORE_PILLARS } from "@/config/company";

export function MandateMetrics() {
  return (
    <section className="bg-petrol py-16 text-white lg:py-24">
      <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-horizon">
            Our Vision
          </p>
          <p className="mt-4 font-display text-2xl leading-snug text-white sm:text-3xl">
            {COMPANY.vision}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="border-t-2 border-horizon pt-5">
              <h3 className="text-xl text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/80">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
