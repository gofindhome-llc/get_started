type PageHeroProps = {
  eyebrow: string
  title: string
  highlight: string
  description: string
  primaryCta: string
  secondaryCta: string
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[78vh] items-center overflow-hidden px-5 pb-20 pt-36 md:px-10 md:pt-32"
      style={{
        background: 'linear-gradient(135deg, #0d1f3c 0%, #1a4080 55%, #0d2a5e 100%)',
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[860px] text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
          {eyebrow}
        </p>
        <h1 className="mb-6 font-serif text-4xl font-extrabold leading-[1.15] text-balance text-white md:text-5xl lg:text-[3.2rem]">
          {title} <em className="not-italic text-gold">{highlight}</em>
        </h1>
        <p className="mx-auto mb-9 max-w-[620px] text-base leading-[1.75] text-pretty text-white/80">
          {description}
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href="#contact"
            className="inline-block rounded-md bg-gold px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-gold-dark"
          >
            {primaryCta}
          </a>
          <a
            href="#services"
            className="inline-block rounded-md border-2 border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            {secondaryCta}
          </a>
        </div>
      </div>
    </section>
  )
}
