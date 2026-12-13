'use client'

import React from 'react'
import { Pause, Play, Radio } from 'lucide-react'
import { useRadio } from './RadioProvider'

export function RadioListenButton({
  label = 'Listen Live',
  playingLabel = 'Pause Radio',
  variant = 'outline',
}: {
  label?: string
  playingLabel?: string
  variant?: 'outline' | 'gold'
}) {
  const { isPlaying, togglePlay } = useRadio()

  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm sm:text-base font-bold transition cursor-pointer'
  const styles =
    variant === 'gold'
      ? 'bg-[#D4A017] text-[#08172C] shadow-lg hover:bg-[#E8B838]'
      : 'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'

  return (
    <button type="button" onClick={togglePlay} className={`${base} ${styles}`}>
      {isPlaying ? (
        <Pause className="h-4 w-4 shrink-0" />
      ) : variant === 'gold' ? (
        <Play className="h-4 w-4 shrink-0 ml-0.5" />
      ) : (
        <Radio className="h-4 w-4 shrink-0 text-[#F5D061]" />
      )}
      <span>{isPlaying ? playingLabel : label}</span>
    </button>
  )
}
