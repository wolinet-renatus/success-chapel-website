import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Calendar, CalendarPlus, Clock, MapPin, Share2 } from 'lucide-react'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

function buildGoogleCalendarUrl(title: string, startIso: string, location?: string | null): string {
  const start = new Date(startIso)
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${title} — Success Chapel`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: location || 'Success Chapel, Nzinje Zuzu, Dodoma, Tanzania',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const MONTHLY_THEMES: Array<{
  num: number
  monthEn: string
  monthSw: string
  themeEn: string
  themeSw: string
}> = [
  { num: 1, monthEn: 'January', monthSw: 'Januari', themeEn: 'Power of Vision', themeSw: 'Nguvu ya Maono' },
  { num: 2, monthEn: 'February', monthSw: 'Februari', themeEn: 'Garment of Honor', themeSw: 'Vazi la Heshima' },
  { num: 3, monthEn: 'March', monthSw: 'Machi', themeEn: 'Understanding Seasons of Faith', themeSw: 'Kuelewa Majira ya Imani' },
  { num: 4, monthEn: 'April', monthSw: 'Aprili', themeEn: 'Power of Holy Spirit', themeSw: 'Nguvu ya Roho Mtakatifu' },
  { num: 5, monthEn: 'May', monthSw: 'Mei', themeEn: 'Power of Faith', themeSw: 'Nguvu ya Imani' },
  { num: 6, monthEn: 'June', monthSw: 'Juni', themeEn: 'Heaven on Earth', themeSw: 'Mbingu Duniani' },
  {
    num: 7,
    monthEn: 'July',
    monthSw: 'Julai',
    themeEn: 'Power of Wisdom (Finances, Health and Spiritual)',
    themeSw: 'Nguvu ya Hekima (Fedha, Afya na Kiroho)',
  },
  { num: 8, monthEn: 'August', monthSw: 'Agosti', themeEn: 'Power of Dream Interpretation', themeSw: 'Nguvu ya Tafsiri ya Ndoto' },
  { num: 9, monthEn: 'September', monthSw: 'Septemba', themeEn: 'Power of Covenants and Altars', themeSw: 'Nguvu ya Maagano na Madhabahu' },
  { num: 10, monthEn: 'October', monthSw: 'Oktoba', themeEn: 'As a man thinketh', themeSw: 'Kama Mtu Aonavyo Nafsini Mwake' },
  { num: 11, monthEn: 'November', monthSw: 'Novemba', themeEn: 'Invisible Doors of Life', themeSw: 'Milango Isiyoonekana ya Maisha' },
  { num: 12, monthEn: 'December', monthSw: 'Desemba', themeEn: 'Kingdom Mindset', themeSw: 'Fikra za Ufalme' },
]

const EVENT_SCHEDULES: Record<string, { en: string; sw: string }> = {
  'annual-fasting-festive': { en: '40 days', sw: 'Siku 40' },
  'prayer-squad-wednesday': { en: 'Every Wednesday', sw: 'Kila Jumatano' },
  'morning-star-prayer': {
    en: 'Every working day · 6:00 a.m. – 6:30 a.m.',
    sw: 'Kila siku ya kazi · 6:00 – 6:30 asubuhi',
  },
  'success-youth-series': {
    en: 'Every Saturday · 3:00 p.m. – 5:00 p.m.',
    sw: 'Kila Jumamosi · 3:00 – 5:00 alasiri',
  },
  'healing-schools': {
    en: 'Monday and Friday · 5:00 p.m. – 6:30 p.m.',
    sw: 'Jumatatu na Ijumaa · 5:00 – 6:30 jioni',
  },
  'overnight-prayers': {
    en: 'Every last week of March, June, September and December',
    sw: 'Kila wiki ya mwisho ya Machi, Juni, Septemba na Desemba',
  },
  'marriage-seminar': {
    en: 'Every last week of March, June, September and December',
    sw: 'Kila wiki ya mwisho ya Machi, Juni, Septemba na Desemba',
  },
  'aug-sep-monthly-fasting-festive': {
    en: 'Three days to the month end',
    sw: 'Siku tatu za mwisho wa mwezi',
  },
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'
  const currentMonth = new Date().getMonth() + 1

  let events: Array<{
    id: string | number
    slug?: string | null
    title: string
    startDate: string
    locationText?: string | null
    coverImage?: unknown
  }> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'events',
      locale: lang,
      sort: 'id',
      limit: 24,
      depth: 2,
    })
    events = res.docs as unknown as typeof events
  } catch {
    // fallback
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <section className="relative overflow-hidden bg-[#0B5190] py-14 text-white">
        <img
          src="/images/church/event-outreach.jpg"
          alt="Success Chapel Events"
          className="absolute inset-0 h-full w-full object-cover object-[center_22%] opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/42 to-black/15" />

        <div className="container relative mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Matukio & Mandhari ya Mwezi' : 'Events & Monthly Themes'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200">
            {lang === 'sw'
              ? 'Jiunge nasi katika ibada za kila wiki, mifungo, na semina katika Makao Makuu — Nzinje Zuzu, Dodoma.'
              : 'Join our monthly spiritual themes, weekly prayer services, fasting seasons, and seminars at Headquarters — Nzinje Zuzu, Dodoma.'}
          </p>
        </div>
      </section>

      {/* Church Main Monthly Themes (January – December) */}
      <section className="container mx-auto mt-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Kalenda ya Mwaka' : 'Annual Spiritual Calendar'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Mandhari Kuu za Kila Mwezi' : 'Church Main Monthly Themes'}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MONTHLY_THEMES.map((item) => {
            const isCurrent = item.num === currentMonth
            return (
              <div
                key={item.num}
                className={
                  isCurrent
                    ? 'rounded-2xl border-2 border-[#0B5190] bg-[#0B5190] p-5 text-white shadow-md'
                    : 'rounded-2xl border border-[#B8BCC1]/60 bg-white p-5 shadow-xs hover:border-[#3086BA] transition'
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={
                      isCurrent
                        ? 'text-xs font-bold uppercase tracking-wider text-[#F7E31D]'
                        : 'text-xs font-bold uppercase tracking-wider text-[#3086BA]'
                    }
                  >
                    {lang === 'sw' ? item.monthSw : item.monthEn}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full bg-[#F7E31D] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0B5190]">
                      {lang === 'sw' ? 'Mwezi Huu' : 'This Month'}
                    </span>
                  )}
                </div>
                <p
                  className={
                    isCurrent
                      ? 'mt-2 text-base font-extrabold leading-snug text-white'
                      : 'mt-2 text-base font-bold leading-snug text-[#0B5190]'
                  }
                >
                  {lang === 'sw' ? item.themeSw : item.themeEn}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Key Church Events */}
      <section className="container mx-auto mt-16">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Ratiba ya Ibada na Mikutano' : 'Regular & Annual Programme'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Matukio Makuu ya Kanisa' : 'Key Church Events'}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const date = new Date(ev.startDate)
            const month = date
              .toLocaleString('en-US', { month: 'short', timeZone: 'Africa/Dar_es_Salaam' })
              .toUpperCase()
            const day = date.toLocaleString('en-US', {
              day: 'numeric',
              timeZone: 'Africa/Dar_es_Salaam',
            })
            const imgUrl = getMediaUrl(ev.coverImage, '/images/church/hero-worship.jpg')
            const scheduleInfo = ev.slug ? EVENT_SCHEDULES[ev.slug] : undefined
            const gcalUrl = buildGoogleCalendarUrl(ev.title, ev.startDate, ev.locationText)
            const whatsappText = encodeURIComponent(
              `Join us at Success Chapel: ${ev.title}${scheduleInfo ? ` (${scheduleInfo.en})` : ''} — ${ev.locationText || 'Headquarters — Nzinje Zuzu, Dodoma'}`,
            )

            return (
              <article
                key={ev.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B5190]">
                    <img
                      src={imgUrl}
                      alt={ev.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-[#0B5190]/95 text-white shadow-md">
                      <span className="text-[0.625rem] font-bold tracking-wider text-[#F7E31D]">
                        {month}
                      </span>
                      <span className="text-xl font-extrabold leading-none">{day}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#0B5190]">{ev.title}</h3>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      {scheduleInfo ? (
                        <div className="flex items-start gap-1.5 font-semibold text-[#0B5190]/90">
                          <Clock className="h-3.5 w-3.5 text-[#ED8D37] shrink-0 mt-0.5" />
                          <span>{lang === 'sw' ? scheduleInfo.sw : scheduleInfo.en}</span>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                            <span>
                              {date.toLocaleDateString('en-GB', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                                timeZone: 'Africa/Dar_es_Salaam',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                            <span>
                              {date.toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit',
                                timeZone: 'Africa/Dar_es_Salaam',
                              })}{' '}
                              EAT
                            </span>
                          </div>
                        </>
                      )}
                      {ev.locationText && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                          <span>{ev.locationText}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 px-6 py-4">
                  <a
                    href={gcalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B5190] px-3 py-2 text-xs font-bold text-white hover:bg-[#3086BA] transition"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#F7E31D]" />
                    <span>{lang === 'sw' ? 'Weka Ukumbusho' : 'Add Reminder'}</span>
                  </a>
                  <a
                    href={`https://wa.me/?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#0B5190] hover:bg-slate-100 transition"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#ED8D37]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
