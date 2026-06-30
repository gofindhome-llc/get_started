const callouts = [
  {
    big: '7%',
    text: 'of Louisiana residents are uninsured — but the bigger crisis is the 47% who have employer coverage yet still can\u2019t afford to use it when it matters.',
  },
  {
    big: '65%',
    text: 'of covered workers face coinsurance when hospitalized, with an average 20% of hospital costs still owed after insurance pays.',
  },
  {
    big: 'Only 27%',
    text: 'of workers earning under $75k could cover an unexpected $2,000 medical expense from savings alone. (Federal Reserve, 2024)',
  },
]

type Bubble = {
  side: 'employer' | 'employee' | 'answer'
  label: string
  body: React.ReactNode
  resolution?: string
}

const bubbles: Bubble[] = [
  {
    side: 'employer',
    label: 'Employer — Metairie Restaurant Owner',
    body: '"My cook has insurance through us. Then he broke his wrist and missed 3 weeks. The insurance covered the surgery but not the paycheck. He almost quit."',
  },
  {
    side: 'employee',
    label: 'Employee — Warehouse Worker, Kenner',
    body: '"I have a $5,000 deductible. When my wife was hospitalized, I put $4,200 on a credit card. We\u2019re still paying it off 18 months later."',
  },
  {
    side: 'employer',
    label: 'Employer — Construction Firm, Metairie',
    body: '"I want to take care of my guys but I can\u2019t afford a Cadillac plan. Is there something I can give them that actually helps without blowing my budget?"',
  },
  {
    side: 'answer',
    label: 'The Answer — Chubb Supplemental Benefits',
    body: (
      <>
        Cash paid <strong>directly to the employee</strong> — not to the hospital — for accidents,
        hospitalization, cancer, critical illness, and more. Employers can offer it at no cost, and
        employees keep it even if they change jobs.
      </>
    ),
    resolution: '→ Starts at $0 cost to the employer. Employee premiums as low as $8–$15/mo.',
  },
]

export function StorySection() {
  return (
    <section id="story" className="bg-cream px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          The Real Conversation
        </p>
        <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          Here&apos;s what happens in South Louisiana every day.
        </h2>
        <p className="max-w-[640px] text-base leading-[1.75] text-muted-ink">
          The gap isn&apos;t in coverage — it&apos;s in the cash to survive the wait. Supplemental
          benefits change that story, one employee at a time.
        </p>

        <div className="mt-12 grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-5">
            {callouts.map((c) => (
              <div key={c.big} className="rounded-lg bg-navy px-6 py-7 text-white">
                <span className="font-serif text-5xl font-extrabold leading-none text-gold">
                  {c.big}
                </span>
                <p className="mt-1.5 text-sm text-white/80">{c.text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[18px]">
            {bubbles.map((b, i) => (
              <div
                key={i}
                className={[
                  'rounded-xl bg-white px-5 py-4 shadow-[0_2px_14px_rgba(0,0,0,0.08)]',
                  b.side === 'employer' ? 'border-l-4 border-blue' : '',
                  b.side === 'employee' ? 'ml-5 border-l-4 border-gold' : '',
                  b.side === 'answer' ? 'border-l-4 border-gold' : '',
                ].join(' ')}
              >
                <p
                  className={[
                    'mb-1.5 text-xs font-bold uppercase tracking-[0.08em]',
                    b.side === 'employer' ? 'text-blue' : 'text-gold',
                  ].join(' ')}
                >
                  {b.label}
                </p>
                <p className="text-sm leading-relaxed text-ink">{b.body}</p>
                {b.resolution && (
                  <p className="mt-2 border-t border-[#e0f2e1] pt-2 text-xs font-semibold text-success">
                    {b.resolution}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
