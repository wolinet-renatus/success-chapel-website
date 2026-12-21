'use client'

import React, { useState } from 'react'
import { CheckCircle2, CreditCard, Heart, ShieldCheck, Smartphone } from 'lucide-react'

const PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 250000]

const CHANNELS = [
  { id: 'mpesa', label: 'M-Pesa (Vodacom)' },
  { id: 'mixx_by_yas', label: 'Mixx by Yas (Tigo Pesa)' },
  { id: 'airtel_money', label: 'Airtel Money' },
  { id: 'card', label: 'Visa / Mastercard' },
]

export function GivingForm({ lang = 'en' }: { lang?: 'en' | 'sw' }) {
  const [frequency, setFrequency] = useState<'one_time' | 'monthly'>('one_time')
  const [fund, setFund] = useState<'tithe' | 'offering' | 'missions' | 'building' | 'thanksgiving'>(
    'tithe',
  )
  const [amount, setAmount] = useState<string>('50000')
  const [channel, setChannel] = useState<string>('mpesa')
  const [donorName, setDonorName] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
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
          amount: Number(amount),
          currency: 'TZS',
          channel,
          frequency,
          fund,
          donorName,
          donorPhone,
          donorEmail,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not initiate giving.')
      setResult({ reference: data.reference, message: data.message })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600" />
        <h3 className="text-xl font-extrabold text-[#0B5190]">
          {lang === 'sw' ? 'Asante kwa Ukarimu Wako!' : 'Thank You for Your Generosity!'}
        </h3>
        <p className="mt-2 text-sm text-slate-700">
          Reference: <strong className="font-mono text-[#0B5190]">{result.reference}</strong>
        </p>
        <p className="mt-2 text-xs text-slate-600 max-w-md mx-auto">{result.message}</p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-5 rounded-xl bg-[#0B5190] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#3086BA] cursor-pointer"
        >
          {lang === 'sw' ? 'Toa Tena' : 'Make Another Gift'}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Frequency Toggle */}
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

      {/* Preset TZS Amounts */}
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
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-extrabold text-[#0B5190] focus:border-[#F7E31D] focus:outline-none"
        />
      </div>

      {/* Fund Designation */}
      <div>
        <label
          htmlFor="give-fund"
          className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          {lang === 'sw' ? 'Kusudi la Sadaka' : 'Fund Designation'}
        </label>
        <select
          id="give-fund"
          name="fund"
          value={fund}
          onChange={(e) => setFund(e.target.value as typeof fund)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 focus:border-[#F7E31D] focus:outline-none"
        >
          <option value="tithe">{lang === 'sw' ? 'Zaka (Tithe)' : 'Tithe'}</option>
          <option value="offering">{lang === 'sw' ? 'Sadaka (Offering)' : 'Offering'}</option>
          <option value="building">{lang === 'sw' ? 'Ujenzi wa Kanisa' : 'Building Fund'}</option>
          <option value="missions">{lang === 'sw' ? 'Umisheni na Matawi' : 'Missions & New Branches'}</option>
          <option value="thanksgiving">{lang === 'sw' ? 'Shukrani' : 'Thanksgiving'}</option>
        </select>
      </div>

      {/* Payment Method */}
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

      {/* Donor Info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="give-donor-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            {lang === 'sw' ? 'Jina Kamili' : 'Full Name'}
          </label>
          <input
            id="give-donor-name"
            name="donorName"
            autoComplete="name"
            type="text"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="e.g. Baraka Mushi"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#F7E31D] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="give-donor-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            {lang === 'sw' ? 'Namba ya Simu (Mobile Money)' : 'Mobile Money / Phone Number'}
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
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#F7E31D] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="give-donor-email"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          {lang === 'sw' ? 'Barua Pepe (Kwa Risiti - Hiari)' : 'Email for Receipt (Optional)'}
        </label>
        <input
          id="give-donor-email"
          name="donorEmail"
          autoComplete="email"
          type="email"
          value={donorEmail}
          onChange={(e) => setDonorEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#F7E31D] focus:outline-none"
        />
      </div>

      {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-6 py-4 text-base font-extrabold text-[#0B5190] shadow-lg hover:bg-[#ED8D37] disabled:opacity-60 transition cursor-pointer"
      >
        <Heart className="h-5 w-5 fill-current" />
        <span>
          {submitting
            ? lang === 'sw'
              ? 'Inachakata...'
              : 'Processing...'
            : `${lang === 'sw' ? 'Toa' : 'Give'} TZS ${Number(amount || 0).toLocaleString()}`}
        </span>
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>
          {lang === 'sw'
            ? 'Taarifa zako za utoaji ni salama na za siri.'
            : 'Encrypted & confidential giving records managed by Success of Christ Church.'}
        </span>
      </p>
    </form>
  )
}
