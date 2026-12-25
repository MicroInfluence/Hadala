const METRICS = [
  { value: "03", label: "Core Operational Divisions" },
  { value: "NPF • BCDA", label: "Verified Federal & Agency Mandates" },
  { value: "Abuja, FCT", label: "Wuse 2 Corporate Headquarters" },
  { value: "Turnkey", label: "Single-Point Procurement & Delivery" },
];

export function StatsBar() {
  return (
    <section className="border-y border-hairline bg-petrol text-white">
      <div className="container-arch grid grid-cols-2 divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {METRICS.map((item) => (
          <div key={item.label} className="px-4 py-8 lg:px-8 lg:py-10">
            <p className="tabular-nums text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {item.value}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-horizon">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
