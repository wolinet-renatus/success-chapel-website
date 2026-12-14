'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Globe, Heart, LogIn, Menu, Play, Radio, X } from 'lucide-react'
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
  const { openRadio } = useRadio()
  const pathname = usePathname() || '/'
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sw' ? 'sw' : 'en'
  const mobileOnly = lang === 'sw' ? 'min-[70rem]:hidden' : 'lg:hidden'
  const nextLang = lang === 'en' ? 'sw' : 'en'

  const navItems = lang === 'sw' && navItemsSw.length > 0 ? navItemsSw : navItemsEn
  const langToggleHref = nextLang === 'sw' ? `${pathname}?lang=sw` : pathname

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B8BCC1]/45 bg-[#FFFFFF]/98 text-[#0B5190] backdrop-blur-md shadow-xs">
      <div className="flex h-20 w-full items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4 min-[90rem]:gap-4 min-[90rem]:px-8">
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

        {/* Desktop navigation */}
        <nav
          className={`hidden flex-1 items-center justify-end gap-1 pr-2 text-[13px] font-semibold xl:text-[14px] min-[85rem]:gap-3 min-[90rem]:text-[15px] min-[96rem]:gap-4 min-[96rem]:pr-5 ${
            lang === 'sw' ? 'min-[70rem]:flex' : 'lg:flex min-[70rem]:gap-2 xl:gap-3'
          }`}
          aria-label="Main navigation"
        >
          {navItems.map((item) =>
            item.newTab ? (
              <a
                key={`${item.label}-${item.url}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap px-1 py-1 min-[85rem]:px-2 text-[#0B5190] hover:text-[#3086BA] transition"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                className="whitespace-nowrap px-1 py-1 min-[85rem]:px-2 text-[#0B5190] hover:text-[#3086BA] transition"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right Actions: Listen Live, Language, Login, Give */}
        <div className="flex shrink-0 items-center gap-2.5 max-[23rem]:gap-1 max-[23rem]:[&>*]:px-2 lg:max-xl:gap-1.5 lg:max-xl:[&>*]:px-2">
          <button
            type="button"
            onClick={openRadio}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#3086BA]/45 bg-[#0B5190]/5 px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition cursor-pointer"
          >
            <Radio className="h-3.5 w-3.5 text-[#ED8D37]" />
            <span>{lang === 'sw' ? 'Sikiliza' : 'Listen Live'}</span>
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
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B8BCC1]/70 text-[#0B5190] hover:bg-[#0B5190]/5 ${mobileOnly}`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Mobile Drawer */}
      {mobileOpen && (
        <div className={`w-full border-t border-[#B8BCC1]/45 bg-[#FFFFFF] px-4 sm:px-8 pb-5 pt-3 shadow-lg ${mobileOnly}`}>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[14px] font-semibold text-[#0B5190] hover:bg-[#3086BA]/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-[#B8BCC1]/45 pt-3">
            <button
              type="button"
              onClick={() => {
                openRadio()
                setMobileOpen(false)
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B5190] px-3 py-2.5 text-sm font-bold text-[#FFFFFF]"
            >
              <Play className="h-4 w-4" />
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
