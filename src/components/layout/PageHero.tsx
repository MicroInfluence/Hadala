interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
}

export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-r from-petrol via-steel to-cerulean py-14 text-white lg:py-20">
      <div className="container-arch max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mist/85">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl text-white sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist/90">
          {lead}
        </p>
      </div>
    </section>
  );
}
