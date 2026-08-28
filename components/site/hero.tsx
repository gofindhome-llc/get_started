import { HeroForm } from './lead-form'
import { ValueSlot } from './value-slot'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-20 pt-36 md:px-10 md:pt-32"
      style={{
        background:
          'linear-gradient(135deg, #0d1f3c 0%, #1a4080 55%, #0d2a5e 100%)',
      }}
    >
      <div className="relative z-10 grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            Small Business Benefits
          </p>
          <h1 className="mb-6 font-serif text-4xl font-extrabold leading-[1.15] text-balance text-white md:text-5xl lg:text-[3.2rem]">
            Your employees have insurance. But do they have <em className="not-italic text-gold">protection</em>?
          </h1>
          <p className="mb-9 text-base leading-[1.75] text-white/80">
            One hospital stay. One diagnosis. One missed paycheck. For most working families in
            Greater New Orleans, that&apos;s the difference between recovery and debt. Chubb
            supplemental benefits close the gap — at little or no cost to you as the employer.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#contact"
              className="inline-block rounded-md bg-gold px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-gold-dark"
            >
              Schedule a 15-Min Call
            </a>
            <a
              href="#products"
              className="inline-block rounded-md border-2 border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              See the Plans
            </a>
            <a
              href="/tech"
              className="inline-block rounded-md border-2 border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Insurance for Startups
            </a>
            <ValueSlot
              triggerLabel="Got Life Insurance?"
              triggerClassName="inline-block cursor-pointer rounded-md border-2 border-gold bg-gold/10 px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy"
            />
          </div>
        </div>

        <HeroForm />
      </div>
    </section>
  )
}
