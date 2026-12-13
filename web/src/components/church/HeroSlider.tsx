'use client'

import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, MapPin, Youtube } from 'lucide-react'
import { RadioListenButton } from './RadioListenButton'

interface HeroSlide {
  image: string
  alt: string
  badgeEn: string
  badgeSw: string
  titleEn: string
  highlightEn: string
  titleSw: string
  highlightSw: string
  subtitleEn: string
  subtitleSw: string
}

const SLIDES: HeroSlide[] = [
  {
    image: '/images/church/hero-worship.jpg',
    alt: 'Success Chapel Dodoma Worship Service',
    badgeEn: 'Wed · Fri · Sun Services — Nzinje Zuzu, Dodoma & Dar es Salaam',
    badgeSw: 'Jumatano · Ijumaa · Jumapili — Nzinje Zuzu, Dodoma & Dar es Salaam',
    titleEn: 'Welcome Home to',
    highlightEn: 'Success Chapel',
    titleSw: 'Karibu Nyumbani',
    highlightSw: 'Success Chapel',
    subtitleEn:
      '"All things are possible by faith" — Luke 9:23. Raising a family of inclusive believers empowered to know Jesus in person and prosper spiritually, financially, and in health.',
    subtitleSw:
      '"Yote yanawezekana kwake aaminiye" — Luka 9:23. Tunalea familia ya waamini wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya.',
  },
  {
    image: '/images/church/hero-preaching.jpg',
    alt: 'Rev. Dr. Sako Mayrick preaching at Success Chapel Dodoma',
    badgeEn: 'Biblical Teaching · English & Kiswahili · Dodoma HQ',
    badgeSw: 'Mafundisho ya Biblia · Kiingereza na Kiswahili · Dodoma',
    titleEn: 'Empowered by',
    highlightEn: 'The Living Word',
    titleSw: 'Kujengwa na',
    highlightSw: 'Neno la Mungu',
    subtitleEn:
      'Watch life-transforming sermons from Senior Pastor Rev. Dr. Sako Mayrick online or join our vibrant sanctuary in Nzinje Zuzu, Dodoma.',
    subtitleSw:
      'Tazama mahubiri yenye kubadilisha maisha kutoka kwa Mchungaji Kiongozi Rev. Dr. Sako Mayrick au jiunge nasi kanisani Nzinje Zuzu, Dodoma.',
  },
  {
    image: '/images/church/hero-prayer.jpg',
    alt: 'Success Chapel congregation in evening prayer',
    badgeEn: 'A House of Prayer · Dodoma · Dar es Salaam · 24/7 Online Radio',
    badgeSw: 'Nyumba ya Maombi · Dodoma · Dar es Salaam · Redio 24/7',
    titleEn: 'Standing Together',
    highlightEn: 'In Bold Faith',
    titleSw: 'Kusimama Pamoja',
    highlightSw: 'Katika Imani',
    subtitleEn:
      'Experience the warmth of worship, fervent prayer, and genuine Christian fellowship — in person every week and worldwide via Success Online Radio.',
    subtitleSw:
      'Pata joto la ibada, maombi ya nguvu na ushirika wa kweli — kanisani kila wiki na duniani kote kupitia Success Online Radio.',
  },
]

export function HeroSlider({
  lang,
  youtubeChannelUrl,
  customTagline,
}: {
  lang: 'en' | 'sw'
  youtubeChannelUrl: string
  customTagline?: string | null
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused])

  const prevSlide = () => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  const nextSlide = () => setActive((prev) => (prev + 1) % SLIDES.length)
  const slide = SLIDES[active]

  return (
    <section
      className="relative overflow-hidden bg-[#08172C] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Success Chapel Featured Highlights"
    >
      {/* Cross-fading full-bleed photographic slides */}
      {SLIDES.map((s, idx) => (
        <img
          key={s.image}
          src={s.image}
          alt={s.alt}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            idx === active ? 'opacity-50' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#08172C]/92 via-[#0B1F3A]/72 to-[#08172C]/45" />

      <div className="container relative mx-auto py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A017]/50 bg-[#08172C]/75 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F5D061] backdrop-blur-sm">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{lang === 'sw' ? slide.badgeSw : slide.badgeEn}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
            {lang === 'sw' ? slide.titleSw : slide.titleEn}{' '}
            <span className="text-[#F5D061]">
              {lang === 'sw' ? slide.highlightSw : slide.highlightEn}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed">
            {active === 0 && customTagline
              ? customTagline
              : lang === 'sw'
                ? slide.subtitleSw
                : slide.subtitleEn}
          </p>

          {/* Primary Mobile-First CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A017] px-5 py-3.5 text-sm sm:text-base font-bold text-[#08172C] shadow-lg hover:bg-[#E8B838] transition"
            >
              <Youtube className="h-5 w-5" />
              <span>{lang === 'sw' ? 'Tazama Mahubiri' : 'Watch Live'}</span>
            </a>

            <RadioListenButton
              label={lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live'}
              playingLabel={lang === 'sw' ? 'Simamisha Redio' : 'Pause Radio'}
            />

            <a
              href="#visit"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-[#08172C]/55 px-5 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-sm hover:bg-white/20 transition"
            >
              <MapPin className="h-4 w-4 text-[#F5D061]" />
              <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
            </a>

            <a
              href="#give"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4A017]/60 bg-[#D4A017]/20 px-5 py-3.5 text-sm sm:text-base font-bold text-[#F5D061] hover:bg-[#D4A017]/30 transition"
            >
              <Heart className="h-4 w-4" />
              <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
            </a>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between pt-6 max-w-md">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === active ? 'w-10 bg-[#D4A017]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#08172C]/60 text-white hover:bg-white/20 transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#08172C]/60 text-white hover:bg-white/20 transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
