import Link from 'next/link'

const plans = [
  'Accident Champion',
  'Cancer Care Protector',
  'Critical Illness',
  'Disability Income',
  'Hospitalization',
  'Universal & Term Life',
]

const pageLinks = [
  { href: '/', label: 'Insurance' },
  { href: '/mortgage-loans', label: 'Mortgage Loans' },
  { href: '/real-estate', label: 'Real Estate' },
]

export function Footer() {
  return (
    <footer className="bg-navy px-5 pb-8 pt-10 md:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-10 border-b border-white/10 pb-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="mb-2.5 text-base font-extrabold tracking-wide text-white">
              Go<span className="text-gold">Find</span>Wealth
            </p>
            <p className="text-sm leading-relaxed text-white/55">
              Helping South Louisiana small businesses give their employees the protection they
              deserve — when a paycheck isn&apos;t enough.
              <br />
              <br />
              An authorized representative of Combined Insurance Company of America, a Chubb company.
            </p>
          </div>

          <div>
            <h5 className="mb-3.5 text-xs font-bold uppercase tracking-[0.1em] text-gold">
              Plans Offered
            </h5>
            <ul className="space-y-2">
              {plans.map((p) => (
                <li key={p} className="text-sm leading-snug text-white/60">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-3.5 text-xs font-bold uppercase tracking-[0.1em] text-gold">
              Contact
            </h5>
            <ul className="space-y-2 text-sm leading-snug text-white/60">
              <li>Ian Cockburn, Licensed Agent</li>
              <li>
                <a href="tel:5046152333" className="transition-colors hover:text-gold">
                  (504) 615-2333
                </a>
              </li>
              <li>
                <a href="mailto:ian70119@yahoo.com" className="transition-colors hover:text-gold">
                  ian70119@yahoo.com
                </a>
              </li>
              <li>
                3500 N. Causeway Blvd
                <br />
                Suite 1200
                <br />
                Metairie, LA 70002
              </li>
            </ul>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
          {pageLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-white/70 transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <p className="pt-6 text-xs leading-relaxed text-white/55">
          Licensed insurance agent. California Department of Insurance License #4530199 · State of
          Louisiana #1249365 · NPN #22093606.
        </p>

        <div className="flex flex-wrap items-start justify-between gap-5 pt-4">
          <p className="max-w-[680px] text-xs leading-relaxed text-white/40">
            © 2026 GoFindWealth · Ian Cockburn · Louisiana State License #1249365 · 3500 North
            Causeway Boulevard, Suite 1200, Metairie, LA 70002 · (504) 615-2333
            <br />
            Insurance products are underwritten by Combined Insurance Company of America, Chicago,
            IL, a Chubb company. In New York, products are underwritten by Combined Life Insurance
            Company of New York (Latham, NY). Products may not be available in all states and are
            subject to underwriting approval. This site is not affiliated with, endorsed by, or
            sponsored by Chubb Limited or its subsidiaries beyond the authorized agent relationship.
            Statistics sourced from KFF, Louisiana Department of Health (LHIS 2023), Federal Reserve
            SHED 2024, Commonwealth Fund 2023, and KFF Employer Health Benefits Survey 2024–2025.
          </p>
          <p className="whitespace-nowrap text-xs text-white/50">Lic. #1249365 · Louisiana</p>
        </div>
      </div>
    </footer>
  )
}
