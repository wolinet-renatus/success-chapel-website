'use client'

import { ArrowUp } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const lang = useSearchParams().get('lang')
  const label = lang === 'sw' ? 'Rudi juu' : 'Back to top'

  useEffect(() => {
    const update = () => setVisible(window.scrollY >= window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-30 grid size-12 cursor-pointer place-items-center rounded-full border-2 border-white bg-[#0B5190] text-white shadow-lg transition-colors hover:bg-[#3086BA] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#ED8D37] sm:right-7"
      onClick={() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
      }}
    >
      <ArrowUp size={23} strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}
