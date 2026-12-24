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

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  let events: Array<{
    id: string | number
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
      sort: 'startDate',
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
            {lang === 'sw' ? 'Kalenda ya Matukio' : 'Events Calendar'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200">
            {lang === 'sw'
              ? 'Jiunge nasi katika ibada za kila wiki, makongamano, na huduma za jamii Dodoma na Dar es Salaam.'
              : 'Join our weekly worship services, conferences, and community outreach across Dodoma and Dar es Salaam.'}
          </p>
        </div>
      </section>

      <section className="container mx-auto mt-12">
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
            const gcalUrl = buildGoogleCalendarUrl(ev.title, ev.startDate, ev.locationText)
            const whatsappText = encodeURIComponent(
              `Join us at Success Chapel: ${ev.title} on ${date.toDateString()} (${ev.locationText || 'Nzinje Zuzu, Dodoma'})`,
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
                    <h2 className="text-lg font-bold text-[#0B5190]">{ev.title}</h2>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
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
