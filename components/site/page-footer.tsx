import Link from 'next/link'

const pageLinks = [
  { href: '/', label: 'Insurance' },
  { href: '/mortgage-loans', label: 'Mortgage Loans' },
  { href: '/real-estate', label: 'Real Estate' },
]

type FooterLine = string | { label: string; href: string }

export type FooterBlock = {
  heading: string
  lines: FooterLine[]
}

type PageFooterProps = {
  tagline: string
  blocks: FooterBlock[]
  legal: string
}

function renderLine(line: FooterLine, key: number) {
  if (typeof line === 'string') {
    return (
      <li key={key} className="text-sm leading-snug text-white/60">
        {line}
      </li>
    )
  }
  return (
    <li key={key} className="text-sm leading-snug">
      <a
        href={line.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/60 underline-offset-2 transition-colors hover:text-gold hover:underline"
      >
        {line.label}
      </a>
    </li>
  )
}

export function PageFooter({ tagline, blocks, legal }: PageFooterProps) {
  return (
    <footer className="bg-navy px-5 pb-8 pt-10 md:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-10 border-b border-white/10 pb-8 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="mb-2.5 text-base font-extrabold tracking-wide text-white">
              Go<span className="text-gold">Find</span>Wealth
            </p>
            <p className="max-w-[340px] text-sm leading-relaxed text-white/55">{tagline}</p>
          </div>

          {blocks.map((block) => (
            <div key={block.heading}>
              <h5 className="mb-3.5 text-xs font-bold uppercase tracking-[0.1em] text-gold">
                {block.heading}
              </h5>
              <ul className="space-y-2">{block.lines.map((l, i) => renderLine(l, i))}</ul>
            </div>
          ))}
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

        <div className="pt-6">
          <p className="mb-3 text-xs leading-relaxed text-white/55">
            Licensed insurance agent. California Department of Insurance License #4530199 · State of
            Louisiana #1249365 · NPN #22093606.
          </p>
          <p className="max-w-[760px] text-xs leading-relaxed text-white/40">{legal}</p>
        </div>
      </div>
    </footer>
  )
}
