import { Check } from 'lucide-react'

const benefits = [
  'Recruit and retain talent in a competitive South Louisiana market — supplemental benefits are among the top factors workers consider when accepting or keeping a job.',
  '67% of workers say health benefits play a major role in whether they accept or stay in a job — and 28% would take a pay cut for better coverage. (KFF 2024)',
  'Employer contributions are typically tax-deductible. A voluntary plan costs the business nothing — employees pay premiums with pre-tax or post-tax dollars.',
  'Simple worksite enrollment — Ian handles all the paperwork, employee education, and onboarding. No administrative burden on you.',
  'Available for businesses with as few as 2 employees. No minimum group size requirements for most voluntary products.',
]

const costRows = [
  { label: 'Average deductible workers owe', value: '$1,886 / yr', green: false },
  { label: 'Average hospital day cost', value: '$2,607 / day', green: false },
  { label: 'Hospitalization plan premium', value: '~$20–$35/mo', green: true },
  { label: 'Accident Champion premium', value: '~$12–$20/mo', green: true },
  { label: 'Critical Illness ($25k) premium', value: '~$18–$30/mo', green: true },
]

export function EmployerSection() {
  return (
    <section id="employers" className="bg-cream px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          For Small Business Owners
        </p>
        <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          Offer benefits your employees actually feel.
        </h2>
        <p className="max-w-[640px] text-base leading-[1.75] text-muted-ink">
          You don&apos;t have to spend more to do more for your team. Supplemental benefits let you
          build a complete safety net around your existing health plan.
        </p>

        <div className="mt-12 grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <ul className="flex flex-col gap-3.5">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm leading-snug text-ink">
                <span className="mt-0.5 flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full bg-gold">
                  <Check className="h-3 w-3 text-white" aria-hidden="true" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-[10px] bg-navy px-8 py-9 text-white">
            <h3 className="mb-5 text-base font-bold uppercase tracking-wide text-gold">
              Sample Cost Comparison
            </h3>
            {costRows.map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between border-b border-white/10 py-3 text-sm"
              >
                <span className="text-white/75">{r.label}</span>
                <span className={r.green ? 'font-bold text-success-soft' : 'font-bold text-white'}>
                  {r.value}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between py-3 text-sm">
              <span className="font-bold text-success-soft">Employer cost (voluntary plan)</span>
              <span className="text-lg font-bold text-success-soft">$0</span>
            </div>
            <p className="mt-4 text-xs text-white/45">
              Premiums vary by age, plan selection, and state. Rates shown are illustrative for a
              non-tobacco 35-year-old in Louisiana.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
