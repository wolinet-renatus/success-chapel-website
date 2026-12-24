'use client'

import React, { useState } from 'react'
import {
  CheckCircle2,
  CreditCard,
  Heart,
  MessageCircle,
  Send,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

const PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 250000]

const CHANNELS = [
  { id: 'mpesa', label: 'M-Pesa (Vodacom)' },
  { id: 'mixx_by_yas', label: 'Mixx by Yas (Tigo Pesa)' },
  { id: 'airtel_money', label: 'Airtel Money' },
  { id: 'card', label: 'Visa / Mastercard' },
]

export function GivingForm({
  lang = 'en',
  mode = 'message_based',
  whatsappUrl = 'https://wa.me/255758531973',
  ownershipNote,
}: {
  lang?: 'en' | 'sw'
  mode?: 'message_based' | 'gateway_enabled'
  whatsappUrl?: string
  ownershipNote?: string | null
}) {
  const [frequency, setFrequency] = useState<'one_time' | 'monthly'>('one_time')
  const [fund, setFund] = useState<
    'tithe' | 'offering' | 'missions' | 'building' | 'bible_school' | 'thanksgiving'
  >('tithe')
  const [amount, setAmount] = useState<string>(mode === 'gateway_enabled' ? '50000' : '')
  const [channel, setChannel] = useState<string>(mode === 'gateway_enabled' ? 'mpesa' : 'message')
  const [donorName, setDonorName] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [donorMessage, setDonorMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ reference: string; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch('/next/give', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: mode === 'message_based' ? 'message_inquiry' : 'gateway',
          amount: amount ? Number(amount) : 0,
          currency: 'TZS',
          channel: mode === 'message_based' ? 'message' : channel,
          frequency,
          fund,
          donorName,
          donorPhone,
          donorEmail,
          donorMessage,
          website,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not submit your request right now.')
      setResult({ reference: data.reference, message: data.message })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl border border-[#3086BA]/40 bg-[#0B5190]/5 p-6 sm:p-8 text-center space-y-3">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B5190]" />
        <h3 className="text-xl font-extrabold text-[#0B5190]">
          {lang === 'sw' ? 'Asante! Tumepokea Ujumbe Wako' : 'Thank You — Message Received'}
        </h3>
        <p className="text-sm text-[#0B5190]/85">
          {lang === 'sw' ? 'Namba ya Kumbukumbu:' : 'Reference:'}{' '}
          <strong className="font-mono text-[#0B5190]">{result.reference}</strong>
        </p>
        <p className="text-xs sm:text-sm text-[#0B5190]/80 max-w-md mx-auto leading-relaxed">
          {result.message}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-5 py-2.5 text-xs font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
          >
            <MessageCircle className="h-4 w-4 text-[#F7E31D]" />
            <span>{lang === 'sw' ? 'Endelea kwa WhatsApp' : 'Continue on WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null)
              setDonorMessage('')
            }}
            className="rounded-xl border border-[#0B5190]/35 px-5 py-2.5 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190]/5 cursor-pointer"
          >
            {lang === 'sw' ? 'Tuma Ujumbe Mwingine' : 'Send Another Message'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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

      {mode === 'message_based' ? (
        <div className="space-y-2 border-b border-[#B8BCC1]/45 pb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Mwongozo wa Utoaji' : 'Direct Church Guidance'}
          </p>
          <h2 className="text-2xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Nataka Kutoa' : 'I Want to Give'}
          </h2>
          <p className="text-sm text-[#0B5190]/80 leading-relaxed">
            {lang === 'sw'
              ? 'Tutumie ujumbe hapa chini au bonyeza WhatsApp na mshiriki wa timu yetu atakuongoza binafsi (ikiwemo kutoa kwa simu ya mkononi au benki).'
              : 'Send a message below or tap WhatsApp and a member of our church team will guide you personally with bank transfer or mobile money giving.'}
          </p>
          <div className="pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-5 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
            >
              <MessageCircle className="h-4 w-4 text-[#F7E31D]" />
              <span>{lang === 'sw' ? 'Tutumie Ujumbe WhatsApp' : 'Message Us on WhatsApp'}</span>
            </a>
          </div>
        </div>
      ) : (
        <>
          {/* Phase-2 Gateway Frequency Toggle */}
          <div className="grid grid-cols-2 compact:grid-cols-1 gap-2 rounded-xl bg-slate-100 p-1">
            {(['one_time', 'monthly'] as const).map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setFrequency(freq)}
                className={`rounded-lg py-2.5 text-sm font-bold transition cursor-pointer ${
                  frequency === freq
                    ? 'bg-[#0B5190] text-white shadow'
                    : 'text-slate-600 hover:text-[#0B5190]'
                }`}
              >
                {freq === 'one_time'
                  ? lang === 'sw'
                    ? 'Mara Moja'
                    : 'One-Time Gift'
                  : lang === 'sw'
                    ? 'Kila Mwezi'
                    : 'Monthly Partner'}
              </button>
            ))}
          </div>

          <div>
            <label
              htmlFor="give-amount"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              {lang === 'sw' ? 'Kiasi (TZS)' : 'Amount (TZS)'}
            </label>
            <div className="mb-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,5rem),1fr))] gap-2">
              {PRESET_AMOUNTS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(String(preset))}
                  className={`rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                    amount === String(preset)
                      ? 'border-[#F7E31D] bg-[#F7E31D]/15 text-[#0B5190]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {preset.toLocaleString()}
                </button>
              ))}
            </div>
            <input
              id="give-amount"
              name="amount"
              type="number"
              min={1000}
              step={500}
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-extrabold text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang === 'sw' ? 'Njia ya Malipo' : 'Payment Channel'}
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {CHANNELS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChannel(ch.id)}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition cursor-pointer ${
                    channel === ch.id
                      ? 'border-[#0B5190] bg-[#0B5190] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {ch.id === 'card' ? (
                    <CreditCard className="h-4 w-4 text-[#F7E31D]" />
                  ) : (
                    <Smartphone className="h-4 w-4 text-[#F7E31D]" />
                  )}
                  <span>{ch.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Fund Designation */}
      <div>
        <label
          htmlFor="give-fund"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
        >
          {lang === 'sw' ? 'Kusudi la Sadaka / Mchango' : 'Gift Designation'}
        </label>
        <select
          id="give-fund"
          name="fund"
          value={fund}
          onChange={(e) => setFund(e.target.value as typeof fund)}
          className="w-full rounded-xl border border-[#B8BCC1] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
        >
          <option value="tithe">{lang === 'sw' ? 'Zaka (Tithe)' : 'Tithe'}</option>
          <option value="offering">{lang === 'sw' ? 'Sadaka (Offering)' : 'Offering'}</option>
          <option value="bible_school">
            {lang === 'sw'
              ? 'Success Bible Institute (Mafunzo ya Wachungaji)'
              : 'Support the Training of a Pastor (Success Bible Institute)'}
          </option>
          <option value="building">{lang === 'sw' ? 'Ujenzi wa Kanisa' : 'Building Fund / City of God'}</option>
          <option value="missions">{lang === 'sw' ? 'Umisheni na Matawi' : 'Missions & New Branches'}</option>
          <option value="thanksgiving">{lang === 'sw' ? 'Shukrani' : 'Thanksgiving'}</option>
        </select>
      </div>

      {/* Donor Info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="give-donor-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
          >
            {lang === 'sw' ? 'Jina Kamili *' : 'Full Name *'}
          </label>
          <input
            id="give-donor-name"
            name="donorName"
            autoComplete="name"
            type="text"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder={lang === 'sw' ? 'Jina lako kamili' : 'Your full name'}
            className="w-full rounded-xl border border-[#B8BCC1] px-4 py-2.5 text-sm text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="give-donor-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
          >
            {lang === 'sw' ? 'Simu / WhatsApp *' : 'Phone / WhatsApp *'}
          </label>
          <input
            id="give-donor-phone"
            name="donorPhone"
            autoComplete="tel"
            type="tel"
            required
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder="+255 7XX XXX XXX"
            className="w-full rounded-xl border border-[#B8BCC1] px-4 py-2.5 text-sm text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="give-donor-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
          >
            {lang === 'sw' ? 'Barua Pepe (Hiari)' : 'Email (Optional)'}
          </label>
          <input
            id="give-donor-email"
            name="donorEmail"
            autoComplete="email"
            type="email"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#B8BCC1] px-4 py-2.5 text-sm text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
          />
        </div>

        {mode === 'message_based' && (
          <div>
            <label
              htmlFor="give-optional-amount"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
            >
              {lang === 'sw' ? 'Kiasi Unachopanga (TZS - Hiari)' : 'Intended Amount (TZS - Optional)'}
            </label>
            <input
              id="give-optional-amount"
              name="amount"
              type="number"
              min={0}
              step={500}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={lang === 'sw' ? 'Hiari' : 'Optional'}
              className="w-full rounded-xl border border-[#B8BCC1] px-4 py-2.5 text-sm text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
            />
          </div>
        )}
      </div>

      {mode === 'message_based' && (
        <div>
          <label
            htmlFor="give-donor-message"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B5190]/75"
          >
            {lang === 'sw' ? 'Ujumbe Wako (Hiari)' : 'Message / How We Can Assist (Optional)'}
          </label>
          <textarea
            id="give-donor-message"
            name="donorMessage"
            rows={3}
            value={donorMessage}
            onChange={(e) => setDonorMessage(e.target.value)}
            placeholder={
              lang === 'sw'
                ? 'Tuambie ikiwa ungependa mwongozo wa simu ya mkononi, uhamisho wa benki, au kuunga mkono Chuo cha Biblia...'
                : 'Let us know if you would like mobile money guidance, bank transfer confirmation, or partnership details...'
            }
            className="w-full rounded-xl border border-[#B8BCC1] px-4 py-2.5 text-sm text-[#0B5190] focus:border-[#3086BA] focus:outline-none"
          />
        </div>
      )}

      {error && <p className="text-xs font-semibold text-[#ED2027]">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-6 py-4 text-base font-extrabold text-[#0B5190] shadow-lg hover:bg-[#ED8D37] hover:text-[#FFFFFF] disabled:opacity-60 transition cursor-pointer"
      >
        {mode === 'message_based' ? (
          <Send className="h-4 w-4" />
        ) : (
          <Heart className="h-5 w-5 fill-current" />
        )}
        <span>
          {submitting
            ? lang === 'sw'
              ? 'Inatuma...'
              : 'Sending...'
            : mode === 'message_based'
              ? lang === 'sw'
                ? 'Tuma Ujumbe wa Utoaji'
                : 'Send Giving Message'
              : `${lang === 'sw' ? 'Toa' : 'Give'} TZS ${Number(amount || 0).toLocaleString()}`}
        </span>
      </button>

      <p className="flex items-start justify-center gap-2 text-xs text-[#0B5190]/75 leading-relaxed">
        <ShieldCheck className="h-4 w-4 text-[#3086BA] shrink-0 mt-0.5" />
        <span>
          {ownershipNote ||
            'Records of gifts belong to Success of Christ Church. No payment card data is collected on church servers.'}
        </span>
      </p>
    </form>
  )
}
