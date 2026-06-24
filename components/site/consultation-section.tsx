import type { LucideIcon } from 'lucide-react'
import { ConsultationForm } from './consultation-form'

export type ContactInfoRow = {
  icon: LucideIcon
  title: string
  lines: string[]
}

type ConsultationSectionProps = {
  eyebrow: string
  heading: string
  intro: string
  formTitle: string
  formSubtitle: string
  services: string[]
  showLocations?: boolean
  infoHeading: string
  infoRows: ContactInfoRow[]
  steps: string[]
  disclaimer: string
}

export function ConsultationSection({
  eyebrow,
  heading,
  intro,
  formTitle,
  formSubtitle,
  services,
  showLocations,
  infoHeading,
  infoRows,
  steps,
  disclaimer,
}: ConsultationSectionProps) {
  return (
    <section id="contact" className="bg-cream px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1120px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
        <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-navy md:text-4xl">
          {heading}
        </h2>
        <p className="max-w-[640px] text-base leading-[1.75] text-muted-ink">{intro}</p>

        <div className="mt-12 grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <ConsultationForm
            title={formTitle}
            subtitle={formSubtitle}
            services={services}
            showLocations={showLocations}
          />

          <div className="flex flex-col gap-7">
            <div>
              <h4 className="mb-4 text-lg font-bold text-navy">{infoHeading}</h4>
              <div className="flex flex-col gap-4">
                {infoRows.map((r) => {
                  const Icon = r.icon
                  return (
                    <div key={r.title} className="flex items-start gap-3.5">
                      <span className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-md bg-navy">
                        <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                      </span>
                      <div>
                        <strong className="block text-sm font-bold text-navy">{r.title}</strong>
                        <span className="text-sm leading-snug text-muted-ink">
                          {r.lines.map((l, i) => (
                            <span key={i} className="block">
                              {l}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-lg bg-navy px-6 py-7 text-white">
              <p className="mb-3.5 text-xs font-bold uppercase tracking-[0.1em] text-gold">
                What Happens Next
              </p>
              <div className="flex flex-col gap-3.5">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <span className="flex h-[26px] w-[26px] flex-shrink-0 items-center justify-center rounded-full bg-gold text-sm font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-snug text-white/80">{s}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border-[1.5px] border-mid px-6 py-5">
              <p className="text-xs leading-relaxed text-muted-ink">{disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
