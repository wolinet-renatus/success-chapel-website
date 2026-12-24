'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function GalleryViewer({
  images,
  sw,
  start,
  limit,
}: {
  images: { src: string; thumbnail: string; alt: string }[]
  sw: boolean
  start: number
  limit: number
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const image = index === null ? null : images[index]
  function move(step: number) {
    setIndex((i) => (i === null ? null : (i + step + images.length) % images.length))
  }
  const control =
    'flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-semibold hover:bg-white/15 disabled:opacity-40 disabled:cursor-default sm:px-4'
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.slice(start, start + limit).map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-haspopup="dialog"
            className="group flex flex-col cursor-zoom-in overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-white text-left shadow-sm transition hover:border-[#3086BA]/70 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#0B5190]"
            onClick={() => {
              setIndex(start + i)
              dialog.current?.showModal()
            }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                loading="lazy"
                className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                src={photo.thumbnail}
                alt={photo.alt}
              />
            </div>
            <div className="flex-1 px-4 py-3 border-t border-slate-100">
              <p className="line-clamp-2 text-sm font-semibold text-[#0B5190] leading-snug">
                {photo.alt}
              </p>
            </div>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={sw ? 'Picha za Matukio' : 'Events Gallery'}
        className="fixed inset-0 m-auto w-[94vw] max-w-5xl overflow-hidden rounded-2xl bg-slate-950 p-0 text-white shadow-2xl backdrop:bg-black/85"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
      >
        <button
          type="button"
          aria-label={sw ? 'Funga' : 'Close'}
          className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-black/65 p-2.5 text-white hover:bg-[#0B5190] transition"
          onClick={() => dialog.current?.close()}
        >
          <X size={22} />
        </button>
        {image && (
          <div className="bg-slate-950">
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className="h-[min(72dvh,calc(92dvh-7rem))] w-full object-contain"
            />
            <p className="px-5 py-2.5 text-center text-sm font-medium text-slate-200 border-t border-white/10">
              {image.alt}
            </p>
          </div>
        )}
        <div className="flex items-center justify-between bg-[#0B5190] px-3 py-2">
          <button
            type="button"
            className={control}
            disabled={images.length < 2}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} />
            {sw ? 'Nyuma' : 'Previous'}
          </button>
          <span aria-live="polite" className="text-sm font-semibold tabular-nums text-[#F7E31D]">
            {(index ?? 0) + 1} / {images.length}
          </span>
          <button
            type="button"
            className={control}
            disabled={images.length < 2}
            onClick={() => move(1)}
          >
            {sw ? 'Mbele' : 'Next'}
            <ChevronRight size={20} />
          </button>
        </div>
      </dialog>
    </>
  )
}
