import {
  Ambulance,
  Heart,
  ShieldCheck,
  HandCoins,
  BedDouble,
  Shield,
  type LucideIcon,
} from 'lucide-react'

type Product = {
  icon: LucideIcon
  name: string
  desc: string
  tag: string
}

const products: Product[] = [
  {
    icon: Ambulance,
    name: 'Accident Champion',
    desc: 'Pays cash for ER visits, hospital stays, outpatient surgery, physical therapy, ambulance, fractures, and more — for any accident, 24/7, on or off the job.',
    tag: 'From ~$12/mo',
  },
  {
    icon: Heart,
    name: 'Cancer Care Protector',
    desc: 'Daily cash during treatment, lump-sum diagnosis benefit, transportation, prescriptions, extended care, and recovery — for internal cancers, leukemia, and more.',
    tag: 'Peace of mind coverage',
  },
  {
    icon: ShieldCheck,
    name: 'Critical Illness',
    desc: 'A lump-sum face amount ($5k–$100k) paid upon diagnosis of heart attack, stroke, cancer, kidney failure, organ transplant, ALS, and more. Recurrence benefit included.',
    tag: 'Lump sum payout',
  },
  {
    icon: HandCoins,
    name: 'Disability Income Champion',
    desc: 'Monthly benefit check replaces lost income when an employee can\u2019t work due to accident or sickness. Includes retirement, education, and Family Medical Leave benefits.',
    tag: 'Replaces lost paychecks',
  },
  {
    icon: BedDouble,
    name: 'Hospitalization',
    desc: 'Daily hospital confinement benefit plus ICU premium, surgery, anesthesia, ambulance, skilled nursing, and at-home recovery — regardless of other insurance.',
    tag: 'Gap filler #1',
  },
  {
    icon: Shield,
    name: 'Life — Universal & Term',
    desc: 'Worksite term life at group rates with portability, plus Universal Life with optional Long-Term Care rider (up to 300% of death benefit for LTC costs).',
    tag: 'Family protection',
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="bg-white px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          Chubb Supplemental Plans
        </p>
        <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          Coverage that pays when your employees need it most.
        </h2>
        <p className="max-w-[640px] text-base leading-[1.75] text-muted-ink">
          Every plan pays cash directly to the employee — no waiting for hospital billing, no
          network restrictions, no hassle.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.name}
                className="rounded-lg border-[1.5px] border-mid p-7 transition-all hover:border-blue hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy">
                  <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                </span>
                <p className="mb-2 text-base font-bold text-navy">{p.name}</p>
                <p className="text-sm leading-relaxed text-muted-ink">{p.desc}</p>
                <span className="mt-3 inline-block rounded-full bg-cream px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-blue">
                  {p.tag}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
