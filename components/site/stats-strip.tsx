const stats = [
  { num: '51%', label: 'of working adults struggle to afford care even with insurance' },
  { num: '38%', label: 'delayed or skipped medical care in 2025 due to cost' },
  { num: '$1,886', label: 'average deductible workers must cover out of pocket first' },
  { num: '$220B', label: 'in medical debt owed by Americans right now' },
]

export function StatsStrip() {
  return (
    <div className="bg-gold px-5 py-7 md:px-10">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.num} className="text-center">
            <span className="block font-serif text-3xl font-extrabold leading-tight text-white">
              {s.num}
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.08em] text-white/80">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
