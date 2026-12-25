interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
}

export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  return (
    <section className="border-b border-hairline bg-surface py-14 lg:py-20">
      <div className="container-arch max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cerulean">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-body">
          {lead}
        </p>
      </div>
    </section>
  );
}
