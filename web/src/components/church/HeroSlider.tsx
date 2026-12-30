'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Heart, MapPin, Pause, Play, Youtube } from 'lucide-react'
import { RadioListenButton } from './RadioListenButton'

export interface CmsHeroSlide {
  id: string
  image: string
  video?: string | null
  alt: string
  badge: string
  title: string
  highlight: string
  subtitle: string
}

export function HeroSlider({
  lang,
  youtubeChannelUrl,
  slides,
}: {
  lang: 'en' | 'sw'
  youtubeChannelUrl: string
  slides: CmsHeroSlide[]
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [videoPaused, setVideoPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const slideList = slides.length > 0 ? slides : []
  const count = slideList.length
  const activeSlide = count > 0 ? slideList[active % count] : null

  useEffect(() => {
    if (paused || count <= 1) return
    const timer = setInterval(
      () => {
        setActive((prev) => (prev + 1) % count)
      },
      activeSlide?.video ? 14000 : 6500,
    )
    return () => clearInterval(timer)
  }, [paused, count, activeSlide?.video])

  const toggleVideo = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
      setVideoPaused(false)
    } else {
      el.pause()
      setVideoPaused(true)
    }
  }

  if (count === 0) return null

  const safeActive = active % count
  const prevSlide = () => setActive((prev) => (prev - 1 + count) % count)
  const nextSlide = () => setActive((prev) => (prev + 1) % count)

  return (
    <section
      className="relative flex flex-1 items-center overflow-hidden bg-[#0B5190] text-[#FFFFFF]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label={lang === 'sw' ? 'Vivutio vya Success Chapel' : 'Success Chapel Featured Highlights'}
    >
      {/* Cross-fading full-bleed video / photographic slides */}
      {slideList.map((s, idx) =>
        s.video ? (
          <video
            key={s.id}
            ref={idx === safeActive ? videoRef : undefined}
            src={s.video}
            poster={s.image}
            autoPlay
            muted
            loop
            playsInline
            preload={idx === 0 ? 'auto' : 'metadata'}
            aria-label={s.alt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              idx === safeActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ) : (
          <img
            key={s.id}
            src={s.image}
            alt={s.alt}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover ${
              idx === 0 ? 'object-[center_18%]' : 'object-[center_18%]'
            } transition-opacity duration-1000 ${
              idx === safeActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ),
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-black/68 via-black/32 to-black/10" />

      {activeSlide?.video && (
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={
            videoPaused
              ? lang === 'sw'
                ? 'Cheza video ya nyuma'
                : 'Play background video'
              : lang === 'sw'
                ? 'Simamisha video ya nyuma'
                : 'Pause background video'
          }
          className="absolute bottom-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FFFFFF]/35 bg-black/45 text-[#FFFFFF] backdrop-blur-xs hover:bg-[#0B5190] transition cursor-pointer"
        >
          {videoPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      )}

      <div className="container relative mx-auto py-8 sm:py-12">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Overlap all captions so the tallest one sets a stable height. */}
          <div className="grid">
            {slideList.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== safeActive}
                className={`col-start-1 row-start-1 space-y-4 sm:space-y-6 ${
                  idx === safeActive ? 'visible' : 'invisible'
                }`}
              >
                {slide.badge && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#F7E31D]/60 bg-[#0B5190]/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F7E31D] backdrop-blur-sm">
                    <MapPin className="h-4 w-4 shrink-0 text-[#ED8D37]" />
                    <span>{slide.badge}</span>
                  </div>
                )}

                <h1 className="text-[clamp(1.75rem,8.5vw,2.25rem)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#FFFFFF]">
                  {slide.title}{' '}
                  <span className="text-[#F7E31D]">{slide.highlight}</span>
                </h1>

                {slide.subtitle && (
                  <p className="text-sm sm:text-lg text-[#FFFFFF]/90 max-w-2xl leading-relaxed">
                    {slide.subtitle}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Primary Mobile-First CTAs (Official SCC Palette) */}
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

            <RadioListenButton label={lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live'} />

            <Link
              href={lang === 'sw' ? '/visit?lang=sw' : '/visit'}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFFFFF]/40 bg-[#0B5190]/55 px-5 py-3.5 text-sm sm:text-base font-bold text-[#FFFFFF] backdrop-blur-sm hover:bg-[#3086BA]/60 transition"
            >
              <MapPin className="h-4 w-4 text-[#F7E31D]" />
              <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
            </Link>

            <Link
              href={lang === 'sw' ? '/give?lang=sw' : '/give'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3.5 text-sm sm:text-base font-extrabold text-[#0B5190] shadow-md hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
            </Link>
          </div>

          {/* Slider Controls */}
          {count > 1 && (
            <div className="flex items-center justify-between sm:pt-4 max-w-md">
              <div className="flex items-center gap-2">
                {slideList.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={lang === 'sw' ? `Nenda slaidi ${idx + 1}` : `Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === safeActive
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
                  aria-label={lang === 'sw' ? 'Slaid iliyopita' : 'Previous hero slide'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFFFFF]/35 bg-[#0B5190]/70 text-[#FFFFFF] hover:bg-[#3086BA] transition cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={lang === 'sw' ? 'Slaid inayofuata' : 'Next hero slide'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFFFFF]/35 bg-[#0B5190]/70 text-[#FFFFFF] hover:bg-[#3086BA] transition cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
