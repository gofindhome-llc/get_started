import Image from 'next/image'
import { MapPin, Phone, Mail, Clock, Shield } from 'lucide-react'

const details = [
  {
    icon: MapPin,
    title: 'Office Address',
    lines: ['3500 North Causeway Boulevard, Suite 1200', 'Metairie, Louisiana 70002'],
  },
  { icon: Phone, title: 'Phone', lines: ['(504) 615-2333'] },
  { icon: Mail, title: 'Email Ian Directly', lines: ['ian70119@yahoo.com'] },
  {
    icon: Clock,
    title: 'Service Hours',
    lines: ['Monday – Friday, 8:30 AM – 5:30 PM CST', 'Appointments available evenings & weekends'],
  },
]

export function OfficeSection() {
  return (
    <section id="office" className="bg-white px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          Where to Find Us
        </p>
        <h2 className="font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          Local office. National strength.
        </h2>

        <div className="mt-12 grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="overflow-hidden rounded-lg shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
            <Image
              src="/images/office-tower.png"
              alt="Executive office tower at 3500 N. Causeway Blvd, Metairie, Louisiana"
              width={640}
              height={480}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            {details.map((d) => {
              const Icon = d.icon
              return (
                <div key={d.title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-cream">
                    <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                  </span>
                  <div>
                    <strong className="mb-0.5 block text-sm font-bold text-navy">{d.title}</strong>
                    <span className="text-sm leading-snug text-muted-ink">
                      {d.lines.map((l, i) => (
                        <span key={i} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              )
            })}
            <span className="inline-flex w-fit items-center gap-2 rounded bg-navy px-3.5 py-2 text-xs font-semibold text-white">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Combined Insurance Company of America · A Chubb Company
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
