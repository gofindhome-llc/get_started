'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Layers, Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Insurance' },
  { href: '/mortgage-loans', label: 'Mortgage Loans' },
  { href: '/real-estate', label: 'Real Estate' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between bg-navy px-5 shadow-[0_2px_16px_rgba(0,0,0,0.25)] md:px-10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>

        <Link href="/" className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-gold">
            <Layers className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="hidden text-base font-bold tracking-wide text-white min-[400px]:inline">
            Go<span className="text-gold">Find</span>Wealth
          </span>
        </Link>
      </div>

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

      {/* Mobile dropdown menu */}
      {open ? (
        <div className="fixed inset-x-0 top-16 z-[60] border-t border-white/10 bg-navy shadow-[0_8px_24px_rgba(0,0,0,0.35)] md:hidden">
          <div className="flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-5 py-4 text-base font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-gold active:bg-white/10"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  )
}
