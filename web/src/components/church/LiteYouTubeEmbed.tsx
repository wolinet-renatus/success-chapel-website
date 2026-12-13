'use client'

import React, { useState } from 'react'
import { Play } from 'lucide-react'

export function LiteYouTubeEmbed({
  videoId,
  title,
  aspectClass = 'aspect-video',
}: {
  videoId?: string | null
  title: string
  aspectClass?: string
}) {
  const [activated, setActivated] = useState(false)

  if (!videoId) {
    return (
      <div
        className={`${aspectClass} relative flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B5190] to-[#3086BA] p-6 text-center text-[#FFFFFF]`}
      >
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7E31D] text-[#0B5190] shadow-lg">
          <Play className="h-6 w-6 ml-0.5" />
        </div>
        <p className="font-semibold text-base">{title}</p>
        <p className="mt-1 text-xs text-[#FFFFFF]/80">
          Add a YouTube Video ID in Payload CMS to stream directly here.
        </p>
      </div>
    )
  }

  if (activated) {
    return (
      <div className={`${aspectClass} overflow-hidden rounded-2xl bg-[#0B5190] shadow-lg`}>
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
      className={`${aspectClass} group relative w-full overflow-hidden rounded-2xl bg-[#0B5190] text-left shadow-lg cursor-pointer`}
    >
      <img
        src={`https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105 opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B5190]/80 via-[#0B5190]/20 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ED2027] text-[#FFFFFF] shadow-xl transition group-hover:scale-110 group-hover:bg-[#ED8D37]">
          <Play className="h-7 w-7 ml-1 fill-current" />
        </span>
      </div>
    </button>
  )
}
