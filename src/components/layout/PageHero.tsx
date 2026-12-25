interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  meta?: string;
}

export function PageHero({ eyebrow, title, lead, meta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-petrol py-16 text-white lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e3f2f7 1px, transparent 1px), linear-gradient(to bottom, #e3f2f7 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(41,144,179,0.22),transparent_65%)]" />
      <div className="container-arch relative">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-horizon">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist/85 sm:text-lg">
          {lead}
        </p>
        {meta && (
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-mist/65">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
