'use client'

import React, { createContext, useContext, useRef, useState } from 'react'
import { ExternalLink, X } from 'lucide-react'

export interface RadioConfig {
  stationName: string
  tagline: string
  streamUrl?: string | null
  onlineRadioBoxUrl: string
  isLive: boolean
}

interface RadioContextValue {
  openRadio: () => void
}

const RadioContext = createContext<RadioContextValue | null>(null)

export function useRadio() {
  const ctx = useContext(RadioContext)
  if (!ctx) throw new Error('useRadio must be used inside RadioProvider')
  return ctx
}

export function RadioProvider({
  config,
  children,
}: {
  config: RadioConfig
  children: React.ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const [failed, setFailed] = useState(false)
  const stream = config.streamUrl?.trim() ||
    (/^https:\/\/onlineradiobox\.com\/tz\/success\/?(?:[?#].*)?$/i.test(config.onlineRadioBoxUrl)
      ? 'https://stream.zeno.fm/crbrdx5zbg0uv'
      : null)
  const [open, setOpen] = useState(false)
  const [sw, setSw] = useState(false)

  function openRadio() {
    setSw(new URLSearchParams(window.location.search).get('lang') === 'sw')
    dialog.current?.showModal()
    setOpen(true)
    setFailed(false)
    // Start within the click event so mobile browsers retain user activation.
    const player = audio.current
    if (stream && player) {
      player.src = stream
      void player.play().catch((error) => {
        if (error.name !== 'AbortError' && dialog.current?.open) setFailed(true)
      })
    }
  }

  function closeRadio() {
    const player = audio.current
    if (player) {
      player.pause()
      player.removeAttribute('src')
      player.load()
    }
    setOpen(false)
  }

  return (
    <RadioContext.Provider value={{ openRadio }}>
      {children}
      <dialog
        ref={dialog}
        onClose={closeRadio}
        aria-labelledby="radio-title"
        className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 shadow-xl backdrop:bg-black/60 sm:h-[90dvh] sm:w-[94vw] sm:max-w-6xl sm:rounded-2xl open:flex open:flex-col"
      >
        <div className="flex shrink-0 items-center gap-2 bg-[#0B5190] px-3 py-2 text-white">
          <h2 id="radio-title" className="min-w-0 flex-1 truncate font-bold">
            {config.stationName}
          </h2>
          <a
            href={config.onlineRadioBoxUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sw ? 'Fungua kwenye kichupo kipya' : 'Open radio in a new tab'}
            className="grid size-11 place-items-center rounded-full hover:bg-white/15"
          >
            <ExternalLink size={18} />
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex h-11 cursor-pointer items-center gap-1 rounded-full bg-white px-4 text-sm font-bold text-[#0B5190]"
          >
            <X size={18} />
            {sw ? 'Funga' : 'Close'}
          </button>
        </div>
        {stream && (
          <audio
            ref={audio}
            controls
            preload="none"
            aria-label={config.stationName}
            onPlaying={() => setFailed(false)}
            className="w-full shrink-0"
          />
        )}
        {failed && (
          <p role="status" className="px-3 py-2 text-sm text-[#0B5190]">
            {sw
              ? 'Redio haikuanza. Bonyeza kitufe cha kucheza hapa chini.'
              : 'Audio could not start. Try the station’s play button below.'}
          </p>
        )}
        {open && (
          <iframe
            title={config.stationName}
            src={config.onlineRadioBoxUrl}
            allow="autoplay; fullscreen"
            className="min-h-0 w-full flex-1 border-0"
          />
        )}
      </dialog>
    </RadioContext.Provider>
  )
}
