'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Globe, Heart, LogIn, Menu, Pause, Play, Radio, X } from 'lucide-react'
import { useRadio } from './RadioProvider'

export interface CmsNavItem {
  label: string
  url: string
  newTab?: boolean
}

interface ChurchHeaderProps {
  navItemsEn: CmsNavItem[]
  navItemsSw: CmsNavItem[]
}

export function ChurchHeader({ navItemsEn, navItemsSw }: ChurchHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isPlaying, togglePlay } = useRadio()
  const pathname = usePathname() || '/'
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sw' ? 'sw' : 'en'
  const nextLang = lang === 'en' ? 'sw' : 'en'

  const navItems = lang === 'sw' && navItemsSw.length > 0 ? navItemsSw : navItemsEn
  const langToggleHref = nextLang === 'sw' ? `${pathname}?lang=sw` : pathname

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B8BCC1]/45 bg-[#FFFFFF]/98 text-[#0B5190] backdrop-blur-md shadow-xs">
      <div className="flex h-20 w-full items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        {/* Official SCC Logo Only — Crisp, Prominent, High Visibility */}
        <Link
          href={lang === 'sw' ? '/?lang=sw' : '/'}
          aria-label="Success of Christ Church — Home"
          className="flex shrink-0 items-center py-1 transition hover:opacity-90"
        >
          <img
            src="/images/church/scc-logo.png"
            alt="Success of Christ Church (Success Chapel)"
            width={160}
            height={134}
            decoding="sync"
            fetchPriority="high"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        {/* Full-Width Evenly Spread Desktop Navigation (100% Payload CMS Header Global) */}
        <nav
          className="hidden lg:flex flex-1 items-center justify-evenly px-6 xl:px-10"
          aria-label="Main navigation"
        >
          {navItems.map((item) =>
            item.newTab ? (
              <a
                key={`${item.label}-${item.url}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap px-2 py-1 text-[15px] font-semibold tracking-tight text-[#0B5190] hover:text-[#3086BA] transition"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                className="whitespace-nowrap px-2 py-1 text-[15px] font-semibold tracking-tight text-[#0B5190] hover:text-[#3086BA] transition"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right Actions: Listen Live, Language, Login, Give */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={togglePlay}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#3086BA]/45 bg-[#0B5190]/5 px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#ED2027]" />
            ) : (
              <Radio className="h-3.5 w-3.5 text-[#ED8D37]" />
            )}
            <span>
              {isPlaying
                ? lang === 'sw'
                  ? 'Inacheza'
                  : 'Live'
                : lang === 'sw'
                  ? 'Sikiliza'
                  : 'Listen Live'}
            </span>
          </button>

          <Link
            href={langToggleHref}
            aria-label="Switch language"
            className="inline-flex items-center gap-1 rounded-lg border border-[#B8BCC1]/70 px-2.5 py-2 text-xs font-bold text-[#0B5190] hover:border-[#0B5190] transition"
          >
            <Globe className="h-3.5 w-3.5 text-[#3086BA]" />
            <span>{lang === 'en' ? 'SW' : 'EN'}</span>
          </Link>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#0B5190]/30 bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition"
          >
            <LogIn className="h-3.5 w-3.5 text-[#3086BA]" />
            <span>{lang === 'sw' ? 'Ingia' : 'Login'}</span>
          </Link>

          <Link
            href={lang === 'sw' ? '/give?lang=sw' : '/give'}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ED2027] px-4 py-2 text-xs sm:text-sm font-bold text-[#FFFFFF] shadow-sm hover:bg-[#0B5190] transition"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B8BCC1]/70 text-[#0B5190] hover:bg-[#0B5190]/5"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden w-full border-t border-[#B8BCC1]/45 bg-[#FFFFFF] px-4 sm:px-8 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-[#0B5190] hover:bg-[#3086BA]/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-[#B8BCC1]/45 pt-3">
            <button
              type="button"
              onClick={() => {
                togglePlay()
                setMobileOpen(false)
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B5190] px-3 py-2.5 text-sm font-bold text-[#FFFFFF]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live Radio'}</span>
            </button>

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B5190] px-4 py-2.5 text-sm font-bold text-[#0B5190]"
            >
              <LogIn className="h-4 w-4" />
              <span>{lang === 'sw' ? 'Ingia' : 'Login'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
