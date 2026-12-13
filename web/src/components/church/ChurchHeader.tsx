'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Globe, Heart, LogIn, Menu, Pause, Play, Radio, X } from 'lucide-react'
import { useRadio } from './RadioProvider'

const NAV_LINKS = [
  { href: '/about', en: 'About', sw: 'Kuhusu' },
  { href: '/sermons', en: 'Watch', sw: 'Mahubiri' },
  { href: '/radio', en: 'Radio', sw: 'Redio' },
  { href: '/events', en: 'Events', sw: 'Matukio' },
  { href: '/#ministries', en: 'Ministries', sw: 'Huduma' },
  { href: '/#visit', en: 'Visit', sw: 'Tutembelee' },
  { href: '/#connect', en: 'Connect', sw: 'Wasiliana' },
]

export function ChurchHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isPlaying, togglePlay } = useRadio()
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sw' ? 'sw' : 'en'
  const nextLang = lang === 'en' ? 'sw' : 'en'

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1F3A]/95 text-white backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between gap-3">
        {/* Brand */}
        <Link href={lang === 'sw' ? '/?lang=sw' : '/'} className="flex items-center gap-2.5 group">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-md ring-1 ring-white/20">
            <img
              src="/images/church/scc-logo.png"
              alt="Success of Christ Church Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-white text-sm sm:text-base group-hover:text-[#F5D061] transition">
              Success Chapel
            </div>
            <div className="text-[11px] text-slate-300 hidden sm:block">
              Success of Christ Church · Dodoma
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={lang === 'sw' && !item.href.includes('#') ? `${item.href}?lang=sw` : item.href}
              className="text-sm font-medium text-slate-200 hover:text-[#F5D061] transition"
            >
              {lang === 'sw' ? item.sw : item.en}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Listen Live, Language Switcher, Give (1-tap!) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#F5D061]" />
            ) : (
              <Radio className="h-3.5 w-3.5 text-[#F5D061]" />
            )}
            <span>{isPlaying ? (lang === 'sw' ? 'Inacheza' : 'Live') : lang === 'sw' ? 'Sikiliza' : 'Listen Live'}</span>
          </button>

          <Link
            href={`/?lang=${nextLang}`}
            aria-label="Switch language"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            <Globe className="h-3.5 w-3.5 text-[#F5D061]" />
            <span>{lang === 'en' ? 'SW' : 'EN'}</span>
          </Link>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-white/15 transition"
          >
            <LogIn className="h-3.5 w-3.5 text-[#F5D061]" />
            <span>{lang === 'sw' ? 'Ingia' : 'Login'}</span>
          </Link>

          <Link
            href={lang === 'sw' ? '/give?lang=sw' : '/give'}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A017] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#08172C] shadow hover:bg-[#E8B838] transition"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#08172C] px-4 pb-5 pt-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={lang === 'sw' && !item.href.includes('#') ? `${item.href}?lang=sw` : item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-100 hover:bg-white/10"
              >
                {lang === 'sw' ? item.sw : item.en}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                togglePlay()
                setMobileOpen(false)
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4A017]/50 bg-[#D4A017]/10 px-3 py-2.5 text-sm font-semibold text-[#F5D061]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live Radio'}</span>
            </button>

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
            >
              <LogIn className="h-4 w-4 text-[#F5D061]" />
              <span>{lang === 'sw' ? 'Ingia' : 'Login'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
