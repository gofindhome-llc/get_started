import { ValueSlot } from '@/components/site/value-slot'

export function ValueSlotSection() {
  return (
    <section className="bg-navy px-5 py-16 text-white md:px-10 md:py-20">
      <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
          Zero cost to employers
        </p>
        <h2 className="mb-4 text-balance font-serif text-3xl font-bold leading-tight md:text-4xl">
          See what Chubb Combined is worth to your team.
        </h2>
        <p className="mb-8 max-w-[560px] text-pretty text-base leading-[1.75] text-white/75">
          Pull the lever, enter your headcount, and watch the total supplemental value stack up —
          all at $0 required employer cost. Life doesn&apos;t have to be a gamble.
        </p>
        <ValueSlot
          triggerLabel="Pull the lever"
          triggerClassName="inline-block cursor-pointer rounded-md bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:brightness-105"
        />
      </div>
    </section>
  )
}
