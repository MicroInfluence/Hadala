import Image from "next/image";
import { VERIFIED_CLIENTS } from "@/config/company";

export function ClientsStrip() {
  return (
    <section className="border-y border-cerulean/20 bg-mist/50 py-8">
      <div className="container-arch flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-cerulean">
          Selected Clients
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-10">
          {VERIFIED_CLIENTS.map((client) => (
            <div key={client.acronym} className="flex items-center gap-3.5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-white">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-medium text-ink">
                {client.name} ({client.acronym})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
