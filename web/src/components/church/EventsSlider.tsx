'use client'

import React, { useRef } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react'

export interface EventCardItem {
  id: string | number
  title: string
  startDate: string
  locationText?: string | null
  imageUrl: string
}

export function EventsSlider({
  events,
  lang,
}: {
  events: EventCardItem[]
  lang: 'en' | 'sw'
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const cardWidth = Math.min(el.clientWidth * 0.85, 380)
    el.scrollBy({ left: direction * cardWidth, behavior: 'smooth' })
  }

  return (
    <section id="events" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Kalenda ya Kanisa' : 'Coming Events'}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Ibada na Matukio Yajayo' : 'Upcoming Services & Events'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={lang === 'sw' ? 'Matukio yaliyopita' : 'Previous events'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B8BCC1] bg-[#FFFFFF] text-[#0B5190] shadow-sm hover:border-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={lang === 'sw' ? 'Matukio yajayo' : 'Next events'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B8BCC1] bg-[#FFFFFF] text-[#0B5190] shadow-sm hover:border-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal snap-scroll events slider */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {events.map((ev) => {
            const date = new Date(ev.startDate)
            const month = date
              .toLocaleString('en-US', { month: 'short', timeZone: 'Africa/Dar_es_Salaam' })
              .toUpperCase()
            const day = date.toLocaleString('en-US', {
              day: 'numeric',
              timeZone: 'Africa/Dar_es_Salaam',
            })
            return (
              <article
                key={ev.id}
                className="w-[85vw] sm:w-[22.5rem] lg:w-[23rem] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm hover:shadow-lg transition"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B5190]">
                  <img
                    src={ev.imageUrl}
                    alt={ev.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-[#0B5190]/95 text-[#FFFFFF] shadow-md">
                    <span className="text-[0.625rem] font-bold tracking-wider text-[#F7E31D]">
                      {month}
                    </span>
                    <span className="text-xl font-extrabold leading-none">{day}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0B5190] leading-snug">{ev.title}</h3>
                  <div className="mt-3 space-y-1.5 text-xs text-[#0B5190]/75">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                      <span>
                        {date.toLocaleDateString('en-GB', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          timeZone: 'Africa/Dar_es_Salaam',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#3086BA] shrink-0" />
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
                        <MapPin className="h-3.5 w-3.5 text-[#ED2027] shrink-0" />
                        <span className="min-w-0">{ev.locationText}</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
