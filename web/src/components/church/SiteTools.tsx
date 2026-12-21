'use client'

import {
  ArrowUp,
  Headset,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  type LucideIcon,
  Settings,
  X,
} from 'lucide-react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FooterChurchData } from './ChurchFooter'

const circle =
  'relative grid size-[30px] sm:size-[32px] after:absolute after:-inset-[5px] sm:after:-inset-[6px] after:rounded-full shrink-0 cursor-pointer place-items-center rounded-full bg-[#ffff66] text-[#484848] shadow-md hover:bg-[#F7E31D] focus-visible:outline-4 focus-visible:outline-[#0B5190]'
const contactLink =
  'flex items-center gap-3 rounded-xl p-2 no-underline hover:bg-sky-50 focus-visible:bg-sky-50'
const action = 'rounded-xl bg-[#0B5190] px-3 py-2 text-white cursor-pointer disabled:opacity-40'
const key = 'chapel-font-size'

export function SiteTools({
  en,
  sw,
  defaultSize,
}: {
  defaultSize: number
  en: FooterChurchData
  sw: FooterChurchData
}) {
  const params = useSearchParams()
  const path = usePathname()
  const kiswahili = params.get('lang') === 'sw'
  const t = (english: string, swahili: string) => (kiswahili ? swahili : english)
  const contact = kiswahili ? sw : en
  const phone = contact.contactPhone || en.contactPhone
  const email = contact.contactEmail || en.contactEmail
  const whatsapp = (contact.whatsapp || en.whatsapp)?.replace(/\D/g, '')
  const [showTop, setShowTop] = useState(false)
  const topLabel = t('Back to top', 'Rudi juu')
  const [expanded, setExpanded] = useState(false)
  const [size, setSize] = useState(defaultSize)
  const [panel, setPanel] = useState<keyof typeof labels | null>(null)
  const anchor = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const labels = {
    support: t('Support', 'Msaada'),
    font: t('Text size', 'Ukubwa wa maandishi'),
  }

  function resize(value: number) {
    setSize(value)
    document.documentElement.style.fontSize = value + '%'
    try {
      localStorage.setItem(key, String(value))
    } catch {
      /* Storage is optional. */
    }
  }

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(key))
      if (saved >= 80 && saved <= 150 && saved % 10 === 0) resize(saved)
    } catch {
      /* Storage is optional. */
    }
  }, [])

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    dialog.current?.close()
  }, [path, params])

  useLayoutEffect(() => {
    const popup = dialog.current
    const button = anchor.current
    if (!panel || !popup || !button) return

    function position() {
      if (!popup || !button) return
      const rect = button.getBoundingClientRect()
      if (!rect.width) {
        popup.close()
        return
      }
      const height = document.documentElement.clientHeight
      popup.style.right = document.documentElement.clientWidth - rect.left + 12 + 'px'
      popup.style.maxWidth = Math.max(0, rect.left - 20) + 'px'
      popup.style.bottom =
        Math.max(8, Math.min(height - rect.bottom, height - popup.offsetHeight - 8)) + 'px'
    }

    if (!popup.open) {
      popup.showModal()
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        popup.animate(
          [
            { transform: 'translateX(36px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 },
          ],
          { duration: 200, easing: 'ease-out' },
        )
      }
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(popup)
    observer.observe(button)
    window.addEventListener('resize', position)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', position)
    }
  }, [panel, size, showTop])

  function trigger(name: keyof typeof labels, Icon: LucideIcon) {
    return (
      <button
        className={circle}
        title={labels[name]}
        aria-label={labels[name]}
        aria-haspopup="dialog"
        onClick={(event) => {
          anchor.current = event.currentTarget
          setPanel(name)
        }}
      >
        <Icon size={15} />
      </button>
    )
  }

  return (
    <>
      <aside
        aria-label={t('Site tools', 'Zana za tovuti')}
        className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-2 sm:right-5 z-30 flex max-h-[90dvh] flex-col items-center gap-[10px] sm:gap-[12px] overflow-y-auto p-[6px]"
      >
        <div
          className={
            (expanded ? 'flex' : 'hidden sm:flex') +
            ' flex-col items-center gap-[10px] sm:gap-[12px]'
          }
        >
          {trigger('support', Headset)}
          {trigger('font', Settings)}
        </div>
        {showTop && (
          <button
            type="button"
            className={circle}
            title={topLabel}
            aria-label={topLabel}
            onClick={() => {
              setExpanded(false)
              document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true })
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
            }}
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        )}
        <button
          className={circle + ' sm:hidden'}
          aria-expanded={expanded}
          aria-label={t('Site tools', 'Zana za tovuti')}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X size={15} /> : <Menu size={15} />}
        </button>
      </aside>
      <dialog
        ref={dialog}
        onClose={() => setPanel(null)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          const { clientX: x, clientY: y } = event
          if (x < left || x > right || y < top || y > bottom) event.currentTarget.close()
        }}
        aria-labelledby="tool-title"
        className="fixed inset-auto m-0 max-h-[calc(100dvh-16px)] w-[20rem] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl backdrop:bg-transparent"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="tool-title" className="text-xl font-bold">
            {panel && labels[panel]}
          </h2>
          <button
            aria-label={t('Close', 'Funga')}
            className="cursor-pointer p-2"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {panel === 'font' && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button className={action} disabled={size <= 80} onClick={() => resize(size - 10)}>
              A−
            </button>
            <output>{size}%</output>
            <button className={action} disabled={size >= 150} onClick={() => resize(size + 10)}>
              A+
            </button>
            <button
              className="w-full cursor-pointer py-2 rounded-xl text-[#0B5190] hover:bg-sky-50"
              onClick={() => resize(defaultSize)}
            >
              {t('Reset', 'Rejesha')}
            </button>
          </div>
        )}
        {panel === 'support' && (
          <div className="grid grid-cols-1 gap-3 [overflow-wrap:anywhere] text-[#0B5190]">
            {phone && (
              <a href={'tel:' + phone} className={contactLink}>
                <Phone aria-hidden="true" size={18} className="shrink-0" />
                <span className="min-w-0">{phone}</span>
              </a>
            )}
            {whatsapp && (
              <a href={'https://wa.me/' + whatsapp} className={contactLink}>
                <MessageCircle aria-hidden="true" size={18} className="shrink-0" />
                <span className="min-w-0">WhatsApp</span>
              </a>
            )}
            {email && (
              <a href={'mailto:' + email} className={contactLink}>
                <Mail aria-hidden="true" size={18} className="shrink-0" />
                <span className="min-w-0">{email}</span>
              </a>
            )}
            {!email && !phone && !whatsapp && (
              <p>{t('Contact details unavailable', 'Mawasiliano hayapatikani')}</p>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
