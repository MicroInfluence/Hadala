import { CORE_PILLARS } from "@/config/company";

export function MandateMetrics() {
  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-arch">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
            How We Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built on Trust and Disciplined Execution
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="border-t-2 border-cerulean pt-5">
              <h3 className="text-lg font-semibold text-ink">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
