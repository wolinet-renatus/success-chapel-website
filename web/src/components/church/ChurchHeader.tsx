'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ChevronDown, Globe, Heart, LogIn, Menu, Play, Radio, X } from 'lucide-react'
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
  const mobileOnly = 'wide-nav:hidden'
  const nextLang = lang === 'en' ? 'sw' : 'en'

  const navItems = lang === 'sw' && navItemsSw.length > 0 ? navItemsSw : navItemsEn
  const langToggleHref = nextLang === 'sw' ? `${pathname}?lang=sw` : pathname

  function eventsMenu(item: CmsNavItem, mobile = false) {
    return (
      <EventsMenu
        key={item.url}
        label={item.label}
        sw={lang === 'sw'}
        mobile={mobile}
        onNavigate={() => setMobileOpen(false)}
      />
    )
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B8BCC1]/45 bg-[#FFFFFF]/98 text-[#0B5190] backdrop-blur-md shadow-xs">
      <div className="flex min-h-20 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 2xl:px-10">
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
            className="compact:h-10 h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation — cleanly centered with balanced spacing away from logo */}
        <nav
          className="hidden wide-nav:flex flex-1 items-center justify-center gap-x-4 px-4 text-[0.875rem] font-semibold tracking-[0.01em] xl:gap-x-6 2xl:gap-x-7 2xl:text-[0.9375rem]"
          aria-label="Main navigation"
        >
          {navItems.map((item) =>
            item.url.split('?')[0] === '/events' ? (
              eventsMenu(item)
            ) : item.newTab ? (
              <a
                key={`${item.label}-${item.url}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-md px-2 py-1.5 text-[#0B5190] hover:bg-[#3086BA]/10 hover:text-[#3086BA] transition"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                className="whitespace-nowrap rounded-md px-2 py-1.5 text-[#0B5190] hover:bg-[#3086BA]/10 hover:text-[#3086BA] transition"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right Actions: Listen Live, Language, Login, Give */}
        <div className="flex shrink-0 items-center gap-2.5 compact:gap-1 compact:[&>*]:px-2 ">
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
            <Globe className="compact:hidden h-3.5 w-3.5 text-[#3086BA]" />
            <span>{lang === 'en' ? 'SW' : 'EN'}</span>
          </Link>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#0B5190]/30 bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition"
          >
            <LogIn className="compact:hidden h-3.5 w-3.5 text-[#3086BA]" />
            <span>{lang === 'sw' ? 'Ingia' : 'Login'}</span>
          </Link>

          <Link
            href={lang === 'sw' ? '/give?lang=sw' : '/give'}
            className="inline-flex compact:max-w-[4rem] items-center gap-1.5 rounded-lg bg-[#ED2027] px-4 py-2 text-xs sm:text-sm font-bold text-[#FFFFFF] shadow-sm hover:bg-[#0B5190] transition"
          >
            <Heart className="compact:hidden h-3.5 w-3.5 fill-current" />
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
        <div
          className={`max-h-[calc(100dvh-5rem-1px)] overflow-y-auto w-full border-t border-[#B8BCC1]/45 bg-[#FFFFFF] px-4 sm:px-8 pb-5 pt-3 shadow-lg ${mobileOnly}`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) =>
              item.url.split('?')[0] === '/events' ? (
                eventsMenu(item, true)
              ) : (
                <Link
                  key={`${item.label}-${item.url}`}
                  href={item.url}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0B5190] hover:bg-[#3086BA]/10"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mt-3 flex compact:flex-col gap-2 border-t border-[#B8BCC1]/45 pt-3">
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

function EventsMenu({
  label,
  sw,
  mobile,
  onNavigate,
}: {
  label: string
  sw: boolean
  mobile: boolean
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = mobile ? 'events-mobile' : 'events-desktop'
  const links = [
    {
      url: '/events',
      title: sw ? 'Kalenda ya Matukio' : 'Events Calendar',
      description: sw
        ? 'Angalia tarehe, muda na mahali pa ibada na mikutano ijayo.'
        : 'Find dates, times and locations for upcoming services and conferences.',
    },
    {
      url: '/events/gallery',
      title: sw ? 'Picha za Matukio' : 'Events Gallery',
      description: sw
        ? 'Tazama picha za ibada, sherehe na huduma zetu kwa jamii.'
        : 'Browse photos from worship services, celebrations and community outreach.',
    },
  ]

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return (
    <div
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`relative flex cursor-pointer items-center gap-1 rounded-t-md font-semibold transition-colors hover:bg-sky-50 motion-reduce:transition-none ${mobile ? 'w-full justify-between px-3 py-2.5 text-sm' : 'px-1 py-1 2xl:px-2'} ${open ? 'bg-sky-50' : ''}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          size={15}
          className={`transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
        <span
          className={`absolute inset-x-0 bottom-0 h-1 bg-[#F7E31D] transition-transform duration-200 motion-reduce:transition-none ${open ? 'scale-x-100' : 'scale-x-0'}`}
        />
      </button>
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity,transform] duration-200 ease-out motion-reduce:transition-none ${mobile ? '' : 'absolute inset-x-0 top-full mx-auto max-w-4xl px-4'} ${open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`mt-1 grid rounded-xl bg-linear-to-r from-[#0B5190] to-[#3086BA] text-white ${mobile ? 'gap-2 p-2' : 'grid-cols-[1fr_2fr_2fr] gap-4 p-4'}`}
          >
            {!mobile && (
              <span className="flex items-center border-r border-[#F7E31D] px-3 text-2xl font-bold">
                {label}
              </span>
            )}
            {links.map(({ url, title, description }) => (
              <Link
                key={url}
                href={url + (sw ? '?lang=sw' : '')}
                onClick={() => {
                  setOpen(false)
                  onNavigate()
                }}
                className="rounded-lg bg-white p-4 text-[#0B5190] shadow-sm transition duration-200 hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow-300 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <span className="block text-base font-bold">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed font-normal text-slate-600">
                  {description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
