import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Clock, ExternalLink, Radio } from 'lucide-react'

import { RadioListenButton } from '@/components/church/RadioListenButton'

export const dynamic = 'force-dynamic'

export default async function RadioPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  let radio: {
    stationName?: string
    tagline?: string
    onlineRadioBoxUrl?: string
    programSchedule?: Array<{
      day: string
      timeRange: string
      programName: string
      host?: string | null
    }>
  } = {}

  try {
    const payload = await getPayload({ config: configPromise })
    radio = (await payload.findGlobal({ slug: 'radio-settings', locale: lang })) as typeof radio
  } catch {
    // Graceful fallback
  }

  const stationName = radio.stationName || 'Success Online Radio'
  const onlineRadioBoxUrl = radio.onlineRadioBoxUrl || 'https://onlineradiobox.com/tz/success/'
  const schedule = radio.programSchedule || []

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <section className="relative overflow-hidden bg-[#0B1F3A] py-16 text-white">
        <img
          src="/images/church/hero-prayer.jpg"
          alt="Success Online Radio 24/7"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08172C]/95 via-[#0B1F3A]/85 to-[#08172C]/65" />

        <div className="container relative mx-auto space-y-5">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full bg-red-600/20 px-3 py-1 text-xs font-bold text-red-300">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span>24/7 GOSPEL INTERNET RADIO</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{stationName}</h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
            {radio.tagline ||
              (lang === 'sw'
                ? 'Redio ya injili ya saa 24 ya Success of Christ Ministries kutoka Dodoma, Tanzania.'
                : '24/7 Gospel Internet Radio of Success of Christ Ministries, streaming worldwide from Dodoma, Tanzania.')}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <RadioListenButton
              variant="gold"
              label={lang === 'sw' ? 'Anza Kusikiliza Sasa' : 'Listen Live Now'}
              playingLabel={lang === 'sw' ? 'Simamisha Redio' : 'Pause Radio'}
            />
            <a
              href={onlineRadioBoxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              <Radio className="h-4 w-4 text-[#F5D061]" />
              <span>OnlineRadioBox</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Weekly Program Schedule */}
      <section className="container mx-auto mt-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#9E720A]">
            {lang === 'sw' ? 'Ratiba ya Vipindi' : 'Programme Highlights'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
            {lang === 'sw' ? 'Vipindi vya Wiki' : 'Weekly Broadcast Schedule (EAT)'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {schedule.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A]/10 px-3 py-1 text-xs font-bold text-[#0B1F3A]">
                <Clock className="h-3.5 w-3.5 text-[#9E720A]" />
                <span>{item.day}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#0B1F3A]">{item.programName}</h3>
              <p className="mt-1 text-sm font-medium text-[#9E720A]">{item.timeRange}</p>
              {item.host && <p className="mt-2 text-xs text-slate-500">Host: {item.host}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
