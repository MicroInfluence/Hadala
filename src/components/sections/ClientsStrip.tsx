import { VERIFIED_CLIENTS } from "@/config/company";

export function ClientsStrip() {
  return (
    <section className="border-b border-hairline bg-surface py-12 lg:py-14">
      <div className="container-arch">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cerulean">
              Institutional Track Record
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-ink sm:text-2xl">
              Selected Agencies & Multilateral Partners Served
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-slate-muted">
            Executed mandates delivered across security mobility, community
            water infrastructure, and continental capacity building.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
          {VERIFIED_CLIENTS.map((client) => (
            <div key={client.acronym} className="bg-canvas p-6">
              <p className="font-mono text-xs font-bold tracking-[0.14em] text-cerulean">
                {client.acronym}
              </p>
              <h3 className="mt-2 text-base font-semibold text-ink">
                {client.name}
              </h3>
              <p className="mt-1.5 text-sm text-slate-body">
                {client.engagement}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-muted">
                {client.sector}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
