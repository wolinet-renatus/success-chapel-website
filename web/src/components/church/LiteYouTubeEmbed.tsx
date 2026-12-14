'use client'

import React, { useState } from 'react'
import { Play } from 'lucide-react'
import { youtubeVideoId } from '@/utilities/youtubeVideoId'

export function LiteYouTubeEmbed({
  videoId: input,
  fallbackUrl,
  thumbnailUrl,
  title,
  aspectClass = 'aspect-video',
}: {
  fallbackUrl?: string
  thumbnailUrl?: string | null
  videoId?: string | null
  title: string
  aspectClass?: string
}) {
  const videoId = input && youtubeVideoId(input)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [failed, setFailed] = useState<string[]>([])
  const youtubeImage = videoId && `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
  const image = [thumbnailUrl, youtubeImage, '/images/church/hero-preaching.jpg'].find(
    (src) => src && !failed.includes(src),
  )

  if (videoId && playingId === videoId) {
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

  const preview = (
    <>
      {image && (
        <img
          key={image}
          src={image}
          alt=""
          loading="lazy"
          onError={() => setFailed((urls) => [...urls, image])}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />
      <span className="video-play-ripples isolate absolute inset-0 flex items-center justify-center">
        <span className="relative z-10 flex h-12 w-[68px] items-center justify-center rounded-xl bg-[#ED2027] text-white shadow-lg transition motion-safe:group-hover:scale-110">
          <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
        </span>
      </span>
    </>
  )

  const className = `${aspectClass} group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-[#0B5190] shadow-lg`

  if (!videoId) {
    return (
      <a className={className} href={fallbackUrl} target="_blank" rel="noopener noreferrer" aria-label={title}>
        {preview}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlayingId(videoId)}
      aria-label={`Play video: ${title}`}
      className={className}
    >
      {preview}
    </button>
  )
}
