'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { submitToFormspree } from '@/lib/submit-form'

const inputClass =
  'w-full rounded-md border-[1.5px] border-[#d0d7e3] bg-[#fafbfc] px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-blue focus:bg-white'
const labelClass = 'mb-1.5 block text-xs font-semibold tracking-wide text-navy'

export function HeroForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await submitToFormspree(e.currentTarget, 'New Benefits Review Request — GoFindWealth')
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[10px] bg-white p-9 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <CheckCircle2 className="h-12 w-12 text-success" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy">Request received</h3>
          <p className="text-sm text-muted-ink">
            Thank you. Ian Cockburn will reach out within one business day to set up your free
            benefits review.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[10px] bg-white p-8 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
      <h3 className="mb-1.5 text-lg font-bold text-navy">Get Your Free Benefits Review</h3>
      <p className="mb-5 text-sm text-muted-ink">
        No obligation. Takes 5 minutes. We handle everything.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div>
          <label className={labelClass} htmlFor="hero-name">
            Your Name *
          </label>
          <input id="hero-name" name="name" required placeholder="Jane Broussard" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="hero-business">
            Business Name *
          </label>
          <input
            id="hero-business"
            name="business"
            required
            placeholder="Bayou Staffing LLC"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="hero-employees">
            Number of Employees
          </label>
          <select id="hero-employees" name="employees" className={inputClass}>
            <option value="">Select…</option>
            <option>1–5</option>
            <option>6–15</option>
            <option>16–50</option>
            <option>51–100</option>
            <option>100+</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="hero-contact">
            Best Phone / Email *
          </label>
          <input
            id="hero-contact"
            name="contact"
            required
            placeholder="504-555-0100 or you@email.com"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-1.5 w-full rounded-md bg-navy py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send My Free Review Request →'}
        </button>
        {error ? (
          <p className="text-center text-xs font-medium text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        <p className="mt-2.5 text-center text-xs leading-relaxed text-muted-ink">
          Sent directly to Ian Cockburn · Licensed Agent #1249365
        </p>
      </form>
    </div>
  )
}
