import Link from 'next/link'
import { Shield, Home as HomeIcon, Landmark, ArrowRight } from 'lucide-react'

const pages = [
  {
    href: '/',
    label: 'Insurance',
    description: 'Life insurance, annuities & supplemental benefits',
    Icon: Shield,
  },
  {
    href: '/mortgage-loans',
    label: 'Mortgage Loans',
    description: 'Residential & commercial lending solutions',
    Icon: Landmark,
  },
  {
    href: '/real-estate',
    label: 'Real Estate',
    description: 'California & Louisiana brokerage services',
    Icon: HomeIcon,
  },
]

export function PageLinks() {
  return (
    <section className="bg-cream px-5 py-14 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Explore Our Services
        </p>
        <h2 className="mb-8 text-center font-serif text-2xl font-bold text-navy md:text-3xl">
          How Can We Help You Build Wealth?
        </h2>
        <p className="mb-8 text-center">
          <Link
            href="/tech"
            className="inline-flex items-center gap-1.5 text-base font-bold text-[#00857C] underline decoration-2 underline-offset-4 transition-colors hover:text-[#006b64]"
          >
            Insurance for Startups
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {pages.map(({ href, label, description, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col rounded-xl border border-mid bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy">
                <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
              </span>
              <span className="mb-1.5 text-lg font-bold text-navy">{label}</span>
              <span className="mb-4 flex-1 text-sm leading-relaxed text-muted-ink">
                {description}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                Learn more
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
