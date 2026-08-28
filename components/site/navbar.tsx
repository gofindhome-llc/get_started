import Link from 'next/link'
import { Layers } from 'lucide-react'

const links = [
  { href: '/', label: 'Insurance' },
  { href: '/mortgage-loans', label: 'Mortgage Loans' },
  { href: '/real-estate', label: 'Real Estate' },
  { href: '/tech', label: 'Insurance for Startups' },
]

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-navy shadow-[0_2px_16px_rgba(0,0,0,0.25)]">
      {/* Top row: logo + CTA (always visible) */}
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-gold">
            <Layers className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="text-base font-bold tracking-wide text-white">
            Go<span className="text-gold">Find</span>Wealth
          </span>
        </Link>

        {/* Desktop inline links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-md bg-gold px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-gold-dark md:px-5 md:text-xs"
        >
          Free Consultation
        </a>
      </div>

      {/* Mobile links row: always visible, no JavaScript required */}
      <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-navy-deep px-3 py-2.5 md:hidden">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="flex-1 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-2 text-center text-[13px] font-semibold text-white transition-colors hover:border-gold hover:text-gold active:bg-gold active:text-white"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
