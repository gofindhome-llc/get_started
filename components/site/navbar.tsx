import Link from 'next/link'
import { Layers } from 'lucide-react'

const links = [
  { href: '/', label: 'Insurance' },
  { href: '/mortgage-loans', label: 'Mortgage Loans' },
  { href: '/real-estate', label: 'Real Estate' },
]

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between bg-navy px-5 shadow-[0_2px_16px_rgba(0,0,0,0.25)] md:px-10">
      <Link href="/" className="flex items-center gap-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded bg-gold">
          <Layers className="h-5 w-5 text-white" aria-hidden="true" />
        </span>
        <span className="text-base font-bold tracking-wide text-white">
          Go<span className="text-gold">Find</span>Wealth
        </span>
      </Link>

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
        className="rounded-md bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-gold-dark"
      >
        Free Consultation
      </a>
    </nav>
  )
}
