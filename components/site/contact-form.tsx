'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { submitToFormspree } from '@/lib/submit-form'

const inputClass =
  'w-full rounded-md border-[1.5px] border-[#d0d7e3] bg-[#fafbfc] px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-blue focus:bg-white'
const labelClass = 'mb-1.5 block text-xs font-semibold tracking-wide text-navy'

export function ContactForm() {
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

  return (
    <div className="rounded-[10px] bg-white p-9 shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
      <h3 className="mb-1.5 text-xl font-bold text-navy">Request a Free Benefits Review</h3>
      <p className="mb-7 text-sm text-muted-ink">
        Serving Orleans, Jefferson, St. Tammany, St. Bernard &amp; surrounding parishes.
      </p>

      {submitted ? (
        <div className="flex flex-col items-center gap-3 rounded-md border-[1.5px] border-[#a5d6a7] bg-[#e8f5e9] px-5 py-8 text-center">
          <CheckCircle2 className="h-10 w-10 text-success" aria-hidden="true" />
          <p className="text-base font-semibold text-success">
            Thank you! Your request has been sent to Ian. He&apos;ll reach out within one business
            day.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="first_name">
                First Name *
              </label>
              <input id="first_name" name="first_name" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="last_name">
                Last Name *
              </label>
              <input id="last_name" name="last_name" required className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="business_name">
              Business Name *
            </label>
            <input id="business_name" name="business_name" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="industry">
              Industry / Type of Business
            </label>
            <select id="industry" name="industry" className={inputClass}>
              <option value="">Select…</option>
              <option>Restaurant / Hospitality</option>
              <option>Construction / Trades</option>
              <option>Healthcare / Medical</option>
              <option>Retail / Service</option>
              <option>Transportation / Logistics</option>
              <option>Professional Services</option>
              <option>Manufacturing</option>
              <option>Other</option>
            </select>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number *
              </label>
              <input id="phone" type="tel" name="phone" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email Address *
              </label>
              <input id="email" type="email" name="email" required className={inputClass} />
            </div>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="num_employees">
                Number of Employees
              </label>
              <select id="num_employees" name="num_employees" className={inputClass}>
                <option value="">Select…</option>
                <option>1–5</option>
                <option>6–15</option>
                <option>16–50</option>
                <option>51–100</option>
                <option>100+</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="parish">
                Parish / Location
              </label>
              <select id="parish" name="parish" className={inputClass}>
                <option value="">Select…</option>
                <option>Orleans</option>
                <option>Jefferson</option>
                <option>St. Tammany</option>
                <option>St. Bernard</option>
                <option>Plaquemines</option>
                <option>Lafourche</option>
                <option>Terrebonne</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="message">
              What&apos;s your biggest concern about your employees&apos; coverage?
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="e.g. High deductibles, missed work, can't afford to add more benefits…"
              className={`${inputClass} h-20 resize-y`}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-1.5 w-full rounded-md bg-navy py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-blue disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Sending…' : 'Send My Request to Ian →'}
          </button>
          {error ? (
            <p className="text-center text-xs font-medium text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <p className="mt-3 text-center text-xs leading-relaxed text-muted-ink">
            Your information is never sold or shared. Licensed Agent: Ian Cockburn · License
            #1249365 · Louisiana
          </p>
        </form>
      )}
    </div>
  )
}
