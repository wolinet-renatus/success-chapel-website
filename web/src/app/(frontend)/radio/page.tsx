import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Clock, ExternalLink, Radio, Smartphone } from 'lucide-react'

import { RadioListenButton } from '@/components/church/RadioListenButton'

export const dynamic = 'force-dynamic'

export default async function RadioPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const radio = await payload.findGlobal({ slug: 'radio-settings', locale: lang })

  const stationName = radio.stationName || 'Success Online Radio'
  const onlineRadioBoxUrl = radio.onlineRadioBoxUrl || 'https://onlineradiobox.com/tz/success/'
  const schedule = radio.programSchedule || []

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B5190] via-[#0B5190] to-[#3086BA] py-7 sm:py-9 text-[#FFFFFF]">
        <div className="container relative mx-auto grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <Link
              href={lang === 'sw' ? '/?lang=sw' : '/'}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
            </Link>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ED2027]/30 px-3 py-0.5 text-[11px] font-bold text-[#FFFFFF]">
                <span className="h-2 w-2 rounded-full bg-[#F7E31D] animate-pulse" />
                <span>24/7 GOSPEL INTERNET RADIO</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{stationName}</h1>
            {radio.tagline && (
              <p className="text-sm font-semibold text-[#F7E31D]">{radio.tagline}</p>
            )}
            {radio.description && (
              <p className="max-w-2xl text-sm text-[#FFFFFF]/90 leading-relaxed">
                {radio.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <RadioListenButton
                variant="gold"
                label={lang === 'sw' ? 'Anza Kusikiliza Sasa' : 'Listen Live Now'}
              />
              <a
                href={onlineRadioBoxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/35 bg-[#FFFFFF]/10 px-4 py-2.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#FFFFFF]/20 transition"
              >
                <Radio className="h-4 w-4 text-[#F7E31D]" />
                <span>OnlineRadioBox</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[240px] lg:ml-auto lg:mr-0 overflow-hidden rounded-2xl border-2 border-[#FFFFFF]/25 bg-[#FFFFFF]/10 shadow-xl">
              <img
                src="/api/media/file/scc-radio-studio-hd.jpg"
                alt={`${stationName} Studio — Dodoma, Tanzania`}
                className="h-[270px] sm:h-[290px] w-full object-cover object-[center_26%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Listings (§11.2) */}
      {(radio.androidAppUrl || radio.iosAppUrl) && (
        <section className="container mx-auto mt-10">
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#B8BCC1]/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
                {lang === 'sw' ? 'Sikiliza Kwenye Simu' : 'Mobile Listening'}
              </p>
              <h2 className="text-xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Programu ya OnlineRadioBox' : 'Listen on the OnlineRadioBox App'}
              </h2>
              <p className="text-sm text-[#0B5190]/80">
                {lang === 'sw'
                  ? 'Pakua programu ya bure ya OnlineRadioBox na utafute “Success Radio”.'
                  : 'Download the free OnlineRadioBox app on Android or iPhone and search for Success Radio.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              {radio.androidAppUrl && (
                <a
                  href={radio.androidAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                >
                  <Smartphone className="h-4 w-4 text-[#F7E31D]" />
                  <span>Google Play</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              )}
              {radio.iosAppUrl && (
                <a
                  href={radio.iosAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0B5190]/35 bg-[#FFFFFF] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition"
                >
                  <Smartphone className="h-4 w-4 text-[#3086BA]" />
                  <span>App Store</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Studio & Broadcast Programmes */}
      <section className="container mx-auto mt-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Kutoka Studio Yetu — Dodoma' : 'From Our Dodoma Studio'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Vipindi Maalum & Studio' : 'Featured Programmes & Studio'}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm">
            <img
              src="/api/media/file/scc-radio-poster-bpp.jpg"
              alt="Breakthroughs Power Prayer (BPP) — Monday to Friday 7:30 AM"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-[#0B5190]">Breakthroughs Power Prayer (BPP)</h3>
              <p className="mt-1 text-xs font-medium text-[#3086BA]">
                {lang === 'sw' ? 'Jumatatu – Ijumaa · 7:30 asubuhi na Veronika' : 'Monday – Friday · 7:30 a.m. with Veronika'}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm">
            <img
              src="/api/media/file/scc-radio-poster-youth.jpg"
              alt="Overcoming Youthful Lust — 10:30 AM"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-[#0B5190]">Overcoming Youthful Lust</h3>
              <p className="mt-1 text-xs font-medium text-[#3086BA]">
                {lang === 'sw' ? 'Saa 4:30 asubuhi (10:30 a.m.)' : 'Broadcast at 10:30 a.m. EAT'}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm">
            <img
              src="/api/media/file/scc-radio-studio-mic-hd.jpg"
              alt="Rev. Dr. Sako Mayrick live on Success Radio Dodoma"
              loading="lazy"
              className="aspect-square w-full object-cover object-[center_28%]"
            />
            <div className="p-4">
              <h3 className="font-bold text-[#0B5190]">
                {lang === 'sw' ? 'Studio ya Success Radio Dodoma' : 'Live from Dodoma Studio'}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#3086BA]">
                {lang === 'sw' ? 'Matangazo ya saa 24/7 mtandaoni' : '24/7 online gospel broadcast'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Program Schedule */}
      {schedule.length > 0 && (
        <section className="container mx-auto mt-12">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Ratiba ya Vipindi' : 'Programme Highlights'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Vipindi vya Wiki' : 'Weekly Broadcast Schedule (EAT)'}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {schedule.map((item, idx) => (
              <div
                key={item.id || idx}
                className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-xs"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0B5190]/10 px-3 py-1 text-xs font-bold text-[#0B5190]">
                  <Clock className="h-3.5 w-3.5 text-[#ED8D37]" />
                  <span>{item.day}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0B5190]">{item.programName}</h3>
                <p className="mt-1 text-sm font-medium text-[#ED8D37]">{item.timeRange}</p>
                {item.host && <p className="mt-2 text-xs text-[#0B5190]/70">Host: {item.host}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
