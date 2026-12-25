import Image from "next/image";
import { VERIFIED_CLIENTS } from "@/config/company";

export function ClientsStrip() {
  return (
    <section className="border-y border-hairline bg-surface/60 py-12">
      <div className="container-arch">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-muted">
          Selected Clients
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VERIFIED_CLIENTS.map((client) => (
            <div
              key={client.acronym}
              className="flex items-center gap-4 rounded-2xl border border-hairline bg-canvas p-5"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  {client.name} ({client.acronym})
                </p>
                <p className="mt-0.5 text-xs text-slate-body">
                  {client.engagement}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
