'use client'

import React, { useState } from 'react'
import { CheckCircle2, Lock, Send } from 'lucide-react'

export function ConnectionCardForm({
  lang = 'en',
  defaultSubject,
}: {
  lang?: 'en' | 'sw'
  defaultSubject?: string
}) {
  const [fullName, setFullName] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [request, setRequest] = useState(defaultSubject ? `[${defaultSubject}] ` : '')
  const [isConfidential, setIsConfidential] = useState(true)
  const [website, setWebsite] = useState('') // honeypot
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const res = await fetch('/next/prayer-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim() || 'Anonymous',
          contactInfo: contactInfo.trim(),
          request: request.trim(),
          isConfidential,
          website,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Could not submit right now. Please try again.')
      }

      setSubmitted(true)
      setFullName('')
      setContactInfo('')
      setRequest('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#F7E31D]/50 bg-[#3086BA]/30 p-6 text-center text-[#FFFFFF]">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[#F7E31D]" />
        <h3 className="text-lg font-bold">
          {lang === 'sw' ? 'Asante! Tumepokea ujumbe wako.' : 'Thank you! We received your message.'}
        </h3>
        <p className="mt-1 text-sm text-[#FFFFFF]/85">
          {lang === 'sw'
            ? 'Timu yetu ya maombi na wachungaji itawasiliana nawe na kukuombea.'
            : 'Our pastoral and prayer team will stand with you in prayer and follow up if requested.'}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-lg border border-[#FFFFFF]/35 px-4 py-2 text-xs font-semibold hover:bg-[#3086BA]"
        >
          {lang === 'sw' ? 'Tuma ombi lingine' : 'Send another request'}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="prayer-full-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            {lang === 'sw' ? 'Jina lako (Hiari)' : 'Your Name (Optional)'}
          </label>
          <input
            id="prayer-full-name"
            name="fullName"
            autoComplete="name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={lang === 'sw' ? 'Mfano: Neema Juma' : 'e.g. Neema Juma'}
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#F7E31D] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="prayer-contact-info"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            {lang === 'sw' ? 'Simu / WhatsApp / Barua pepe' : 'Phone / WhatsApp / Email'}
          </label>
          <input
            id="prayer-contact-info"
            name="contactInfo"
            autoComplete="tel"
            type="text"
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            placeholder="+255 7XX XXX XXX"
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#F7E31D] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="prayer-request-text"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
        >
          {lang === 'sw'
            ? 'Ombi la Maombi au Ujumbe wa Kutembelea *'
            : 'Prayer Request or Connection Note *'}
        </label>
        <textarea
          id="prayer-request-text"
          name="request"
          required
          rows={4}
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder={
            lang === 'sw'
              ? 'Tuambie jinsi tunavyoweza kukuombea au kukukaribisha Jumapili hii...'
              : 'Share how we can pray with you, or let us know if you are planning a visit...'
          }
          className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#F7E31D] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#FFFFFF]/90 cursor-pointer">
        <input
          type="checkbox"
          checked={isConfidential}
          onChange={(e) => setIsConfidential(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded accent-[#F7E31D]"
        />
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-[#F7E31D] shrink-0" />
          {lang === 'sw'
            ? 'Siri — ionekane na Wachungaji / Wasimamizi pekee'
            : 'Keep confidential (Pastors & Church Administrators only)'}
        </span>
      </label>

      {error && <p className="text-xs font-semibold text-[#F7E31D]">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-6 py-3.5 text-sm font-extrabold text-[#0B5190] shadow-lg hover:bg-[#ED8D37] hover:text-[#FFFFFF] disabled:opacity-60 transition cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>
          {submitting
            ? lang === 'sw'
              ? 'Inatuma...'
              : 'Sending...'
            : lang === 'sw'
              ? 'Tuma Ujumbe'
              : 'Send Connection Card'}
        </span>
      </button>
    </form>
  )
}
