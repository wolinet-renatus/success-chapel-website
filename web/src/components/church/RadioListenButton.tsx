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
      ? 'bg-[#F7E31D] text-[#0B5190] shadow-lg hover:bg-[#ED8D37] hover:text-[#FFFFFF]'
      : 'border border-[#FFFFFF]/40 bg-[#0B5190]/55 text-[#FFFFFF] backdrop-blur-sm hover:bg-[#3086BA]'

  return (
    <button type="button" onClick={togglePlay} className={`${base} ${styles}`}>
      {isPlaying ? (
        <Pause className="h-4 w-4 shrink-0" />
      ) : variant === 'gold' ? (
        <Play className="h-4 w-4 shrink-0 ml-0.5" />
      ) : (
        <Radio className="h-4 w-4 shrink-0 text-[#F7E31D]" />
      )}
      <span>{isPlaying ? playingLabel : label}</span>
    </button>
  )
}
