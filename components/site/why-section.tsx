const items = [
  {
    num: 'A+',
    title: 'AM Best Financial Strength Rating',
    body: 'Chubb (Combined Insurance) holds an A+ Superior rating from AM Best and an A+ from the Better Business Bureau — financial strength your employees can depend on at claim time.',
  },
  {
    num: '$0',
    title: 'Employer Cost Options Available',
    body: 'You choose — fully employer-paid, voluntary (100% employee-paid), or shared contribution. Offer meaningful benefits without disrupting your budget. Voluntary plans cost you nothing.',
  },
  {
    num: '100+',
    title: 'Years of Claims-Paying Experience',
    body: 'Combined Insurance (a Chubb company) has been paying claims for over 100 years. When your employee files a claim, a real check goes directly to them — fast, no gimmicks.',
  },
  {
    num: 'Local',
    title: 'Based Right Here in Metairie',
    body: 'Ian Cockburn works and lives in South Louisiana. He understands the economic realities of working families here — from the hospitality industry to construction to healthcare.',
  },
  {
    num: 'Cash',
    title: 'Paid Directly to Your Employees',
    body: 'Benefits go straight to the employee, not the hospital. They use the cash however they need — rent, groceries, car payment, medical bills. No restrictions.',
  },
  {
    num: 'Portable',
    title: 'Policies Employees Keep for Life',
    body: 'Employees own their policies. If they change jobs, they take coverage with them. This makes your benefit package a genuine retention tool, not just a checkbox.',
  },
]

export function WhySection() {
  return (
    <section className="bg-navy px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          Why Chubb. Why GoFindWealth.
        </p>
        <h2 className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
          A name you trust. An agent who knows your community.
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="border-t-[3px] border-gold pt-5">
              <p className="mb-2.5 font-serif text-3xl font-extrabold leading-none text-gold">
                {it.num}
              </p>
              <p className="mb-2 text-sm font-bold text-white">{it.title}</p>
              <p className="text-sm leading-relaxed text-white/65">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
