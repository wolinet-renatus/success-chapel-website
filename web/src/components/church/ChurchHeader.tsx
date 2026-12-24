'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  BookOpen,
  Calendar,
  ChevronDown,
  Globe,
  GraduationCap,
  Heart,
  Home,
  Images,
  Info,
  LogIn,
  MapPin,
  Menu,
  Play,
  Radio,
  Users,
  Video,
  X,
} from 'lucide-react'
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

function getNavIcon(url: string) {
  const path = url.split('?')[0]
  if (path === '/') return Home
  if (path.startsWith('/about')) return Info
  if (path.startsWith('/sermons')) return Video
  if (path.startsWith('/radio')) return Radio
  if (path.startsWith('/events/gallery')) return Images
  if (path.startsWith('/events')) return Calendar
  if (path.startsWith('/ministries')) return Users
  if (path.startsWith('/bible-school')) return GraduationCap
  if (path.startsWith('/ebooks')) return BookOpen
  if (path.startsWith('/visit')) return MapPin
  if (path.startsWith('/give')) return Heart
  return Globe
}

export function ChurchHeader({ navItemsEn, navItemsSw }: ChurchHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { openRadio } = useRadio()
  const pathname = usePathname() || '/'
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sw' ? 'sw' : 'en'
  const mobileOnly = 'wide-nav:hidden'
  const nextLang = lang === 'en' ? 'sw' : 'en'

  const navItems = lang === 'sw' && navItemsSw.length > 0 ? navItemsSw : navItemsEn
  const langToggleHref = nextLang === 'sw' ? `${pathname}?lang=sw` : pathname

  useEffect(() => {
    setMounted(true)
  }, [])

  // Close drawer on route changes
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname, searchParams])

  // Lock body scroll & handle Escape key while drawer is open
  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const isActive = (url: string) => {
    const clean = url.split('?')[0]
    if (clean === '/') return pathname === '/'
    return pathname === clean || pathname.startsWith(`${clean}/`)
  }

  function eventsMenu(item: CmsNavItem) {
    return (
      <EventsMenu
        key={item.url}
        label={item.label}
        sw={lang === 'sw'}
        onNavigate={() => setMobileOpen(false)}
      />
    )
  }

  const drawerPortal =
    mounted &&
    createPortal(
      <div
        className={`fixed inset-0 z-[70] wide-nav:hidden transition-opacity duration-250 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Semi-transparent Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
        />

        {/* Material-Style Left Slide-Over Navigation Drawer */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'sw' ? 'Menyu ya Ukurasa' : 'Navigation Menu'}
          className={`absolute left-0 top-0 flex h-dvh w-[84vw] max-w-[310px] flex-col bg-[#FFFFFF] shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Brand Header (Matches clean Material profile header layout) */}
          <div className="flex items-start justify-between border-b border-[#B8BCC1]/50 px-5 pb-4 pt-5">
            <Link
              href={lang === 'sw' ? '/?lang=sw' : '/'}
              onClick={() => setMobileOpen(false)}
              className="flex flex-col gap-2.5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B8BCC1]/50 bg-[#FFFFFF] p-1.5 shadow-sm">
                <img
                  src="/images/church/scc-logo.png"
                  alt="Success Chapel Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[1.0625rem] font-extrabold leading-tight text-slate-900">
                  Success Chapel
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {lang === 'sw'
                    ? 'Kanisa la Mafanikio ya Kristo · Dodoma'
                    : 'Success of Christ Church · Dodoma'}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={lang === 'sw' ? 'Funga menyu' : 'Close menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-[#0B5190] transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Icon Navigation List */}
          <nav
            className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5"
            aria-label={lang === 'sw' ? 'Menyu ya simu' : 'Mobile navigation'}
          >
            {/* Home */}
            <Link
              href={lang === 'sw' ? '/?lang=sw' : '/'}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-4 rounded-xl px-3.5 py-2.5 text-[0.9375rem] transition ${
                isActive('/')
                  ? 'bg-[#0B5190]/10 font-bold text-[#0B5190]'
                  : 'font-medium text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Home
                className={`h-5 w-5 shrink-0 ${isActive('/') ? 'text-[#0B5190]' : 'text-slate-500'}`}
              />
              <span>{lang === 'sw' ? 'Nyumbani' : 'Home'}</span>
            </Link>

            {/* CMS Navigation Items */}
            {navItems.map((item) => {
              const cleanPath = item.url.split('?')[0]
              const Icon = getNavIcon(item.url)
              const active = isActive(item.url)

              if (cleanPath === '/events') {
                return (
                  <div key={item.url}>
                    <button
                      type="button"
                      onClick={() => setMobileEventsOpen((prev) => !prev)}
                      aria-expanded={mobileEventsOpen}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.9375rem] transition cursor-pointer ${
                        active
                          ? 'bg-[#0B5190]/10 font-bold text-[#0B5190]'
                          : 'font-medium text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <Calendar
                          className={`h-5 w-5 shrink-0 ${active ? 'text-[#0B5190]' : 'text-slate-500'}`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                          mobileEventsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileEventsOpen && (
                      <div className="mt-0.5 ml-6 space-y-0.5 border-l-2 border-[#0B5190]/15 pl-3">
                        <Link
                          href={lang === 'sw' ? '/events?lang=sw' : '/events'}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                            pathname === '/events'
                              ? 'bg-[#3086BA]/12 font-bold text-[#0B5190]'
                              : 'font-medium text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <Calendar className="h-4 w-4 shrink-0 text-[#ED8D37]" />
                          <span>{lang === 'sw' ? 'Kalenda ya Matukio' : 'Events Calendar'}</span>
                        </Link>
                        <Link
                          href={lang === 'sw' ? '/events/gallery?lang=sw' : '/events/gallery'}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                            pathname === '/events/gallery'
                              ? 'bg-[#3086BA]/12 font-bold text-[#0B5190]'
                              : 'font-medium text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <Images className="h-4 w-4 shrink-0 text-[#3086BA]" />
                          <span>{lang === 'sw' ? 'Picha za Matukio' : 'Events Gallery'}</span>
                        </Link>
                      </div>
                    )}
                  </div>
                )
              }

              const rowClass = `flex items-center gap-4 rounded-xl px-3.5 py-2.5 text-[0.9375rem] transition ${
                active
                  ? 'bg-[#0B5190]/10 font-bold text-[#0B5190]'
                  : 'font-medium text-slate-700 hover:bg-slate-100'
              }`

              return item.newTab ? (
                <a
                  key={`${item.label}-${item.url}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className={rowClass}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${active ? 'text-[#0B5190]' : 'text-slate-500'}`}
                  />
                  <span>{item.label}</span>
                </a>
              ) : (
                <Link
                  key={`${item.label}-${item.url}`}
                  href={item.url}
                  onClick={() => setMobileOpen(false)}
                  className={rowClass}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${active ? 'text-[#0B5190]' : 'text-slate-500'}`}
                  />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            {/* Divider before secondary actions */}
            <div className="my-2.5 border-t border-[#B8BCC1]/45" />

            <button
              type="button"
              onClick={() => {
                openRadio()
                setMobileOpen(false)
              }}
              className="flex w-full items-center gap-4 rounded-xl px-3.5 py-2.5 text-[0.9375rem] font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <Play className="h-5 w-5 shrink-0 text-[#ED8D37]" />
              <span>{lang === 'sw' ? 'Sikiliza Redio' : 'Listen Live Radio'}</span>
            </button>

            <Link
              href={langToggleHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-4 rounded-xl px-3.5 py-2.5 text-[0.9375rem] font-medium text-slate-700 hover:bg-slate-100 transition"
            >
              <Globe className="h-5 w-5 shrink-0 text-[#3086BA]" />
              <span>
                {lang === 'en' ? 'Badili kwenda Kiswahili' : 'Switch to English'}
              </span>
            </Link>

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-4 rounded-xl px-3.5 py-2.5 text-[0.9375rem] font-medium text-slate-700 hover:bg-slate-100 transition"
            >
              <LogIn className="h-5 w-5 shrink-0 text-slate-500" />
              <span>{lang === 'sw' ? 'Ingia (CMS Login)' : 'Staff Login'}</span>
            </Link>
          </nav>

          {/* Sticky Bottom Give CTA */}
          <div className="border-t border-[#B8BCC1]/50 p-4">
            <Link
              href={lang === 'sw' ? '/give?lang=sw' : '/give'}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ED2027] px-4 py-3 text-sm font-bold text-[#FFFFFF] shadow-sm hover:bg-[#0B5190] transition"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give Online'}</span>
            </Link>
          </div>
        </aside>
      </div>,
      document.body,
    )

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B8BCC1]/45 bg-[#FFFFFF]/98 text-[#0B5190] backdrop-blur-md shadow-xs">
      <div className="flex min-h-20 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 2xl:px-10">
        {/* Official SCC Logo Only — Crisp, Prominent, High Visibility */}
        <Link
          href={lang === 'sw' ? '/?lang=sw' : '/'}
          aria-label={lang === 'sw' ? 'Kanisa la Mafanikio ya Kristo — Nyumbani' : 'Success of Christ Church — Home'}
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
          aria-label={lang === 'sw' ? 'Menyu kuu' : 'Main navigation'}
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

        {/* Right Actions: Listen Live, Language, Login, Give, Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 compact:gap-1 compact:[&>*]:px-2">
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
            aria-label={lang === 'sw' ? 'Badili lugha' : 'Switch language'}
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
            className="inline-flex compact:max-w-[4rem] items-center gap-1.5 rounded-lg bg-[#ED2027] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#FFFFFF] shadow-sm hover:bg-[#0B5190] transition"
          >
            <Heart className="compact:hidden h-3.5 w-3.5 fill-current" />
            <span>{lang === 'sw' ? 'Toa Sadaka' : 'Give'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={lang === 'sw' ? 'Fungua menyu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#B8BCC1]/70 text-[#0B5190] hover:bg-[#0B5190]/5 transition cursor-pointer ${mobileOnly}`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {drawerPortal}
    </header>
  )
}

function EventsMenu({
  label,
  sw,
  onNavigate,
}: {
  label: string
  sw: boolean
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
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
        aria-controls="events-desktop"
        onClick={() => setOpen(!open)}
        className={`relative flex cursor-pointer items-center gap-1 rounded-t-md px-2 py-1.5 font-semibold transition-colors hover:bg-sky-50 motion-reduce:transition-none ${open ? 'bg-sky-50' : ''}`}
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
        id="events-desktop"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity,transform] duration-200 ease-out motion-reduce:transition-none absolute inset-x-0 top-full mx-auto max-w-4xl px-4 ${open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mt-1 grid grid-cols-[1fr_2fr_2fr] gap-4 rounded-xl bg-linear-to-r from-[#0B5190] to-[#3086BA] p-4 text-white">
            <span className="flex items-center border-r border-[#F7E31D] px-3 text-2xl font-bold">
              {label}
            </span>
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
