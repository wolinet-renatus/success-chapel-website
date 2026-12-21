'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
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

  return (
    <section
      className="relative flex flex-1 items-center overflow-hidden bg-[#0B5190] text-[#FFFFFF]"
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
            idx === active ? 'opacity-45' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B5190]/92 via-[#0B5190]/72 to-[#3086BA]/45" />

      <div className="container relative mx-auto py-6 sm:py-10">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Overlap all captions so the tallest one sets a stable height. */}
          <div className="grid">
            {SLIDES.map((slide, idx) => (
              <div
                key={slide.image}
                aria-hidden={idx !== active}
                className={`col-start-1 row-start-1 space-y-4 sm:space-y-6 ${idx === active ? 'visible' : 'invisible'}`}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F7E31D]/60 bg-[#0B5190]/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F7E31D] backdrop-blur-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-[#ED8D37]" />
                  <span>{lang === 'sw' ? slide.badgeSw : slide.badgeEn}</span>
                </div>

                <h1 className="text-[clamp(1.75rem,8.5vw,2.25rem)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#FFFFFF]">
                  {lang === 'sw' ? slide.titleSw : slide.titleEn}{' '}
                  <span className="text-[#F7E31D]">
                    {lang === 'sw' ? slide.highlightSw : slide.highlightEn}
                  </span>
                </h1>

                <p className="text-sm sm:text-lg text-[#FFFFFF]/90 max-w-2xl leading-relaxed">
                  {idx === 0 && customTagline
                    ? customTagline
                    : lang === 'sw'
                      ? slide.subtitleSw
                      : slide.subtitleEn}
                </p>
              </div>
            ))}
          </div>

          {/* Primary Mobile-First CTAs (Logo Palette Only) */}
          <div className="grid grid-cols-2 compact:grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-3 sm:pt-2 max-sm:[&>*]:px-2 max-sm:[&>*]:py-3 max-sm:[&>*]:text-center">
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ED2027] px-5 py-3.5 text-sm sm:text-base font-bold text-[#FFFFFF] shadow-lg hover:bg-[#ED8D37] transition"
            >
              <Youtube className="h-5 w-5" />
              <span>{lang === 'sw' ? 'Tazama Mahubiri' : 'Watch Live'}</span>
            </a>

            <RadioListenButton
              label={lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live'}
            />

            <a
              href="#visit"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/40 bg-[#0B5190]/55 px-5 py-3.5 text-sm sm:text-base font-bold text-[#FFFFFF] backdrop-blur-sm hover:bg-[#3086BA]/60 transition"
            >
              <MapPin className="h-4 w-4 text-[#F7E31D]" />
              <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
            </a>

            <Link
              href={lang === 'sw' ? '/give?lang=sw' : '/give'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3.5 text-sm sm:text-base font-extrabold text-[#0B5190] shadow-md hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
            </Link>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between sm:pt-4 max-w-md">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === active
                      ? 'w-10 bg-[#F7E31D]'
                      : 'w-2.5 bg-[#FFFFFF]/45 hover:bg-[#FFFFFF]/80'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFFFFF]/35 bg-[#0B5190]/70 text-[#FFFFFF] hover:bg-[#3086BA] transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFFFFF]/35 bg-[#0B5190]/70 text-[#FFFFFF] hover:bg-[#3086BA] transition cursor-pointer"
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
