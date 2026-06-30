import type { LucideIcon } from 'lucide-react'

export type FeatureItem = {
  icon: LucideIcon
  name: string
  desc: string
  tag: string
  cta: string
}

type FeatureGridProps = {
  eyebrow: string
  heading: string
  intro: string
  items: FeatureItem[]
}

export function FeatureGrid({ eyebrow, heading, intro, items }: FeatureGridProps) {
  return (
    <section id="services" className="bg-white px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
        <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          {heading}
        </h2>
        <p className="max-w-[640px] text-base leading-[1.75] text-muted-ink">{intro}</p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.name}
                className="flex flex-col rounded-lg border-[1.5px] border-mid p-7 transition-all hover:border-blue hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy">
                  <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                </span>
                <p className="mb-2 text-base font-bold text-navy">{item.name}</p>
                <p className="text-sm leading-relaxed text-muted-ink">{item.desc}</p>
                <span className="mt-3 inline-block self-start rounded-full bg-cream px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-blue">
                  {item.tag}
                </span>
                <a
                  href="#contact"
                  className="mt-5 inline-block text-sm font-bold text-gold transition-colors hover:text-gold-dark"
                >
                  {item.cta} →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
