'use client'

import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ExternalLink, Pause, Play, Radio, Volume2, VolumeX, X } from 'lucide-react'

export interface RadioConfig {
  stationName: string
  tagline: string
  streamUrl?: string | null
  onlineRadioBoxUrl: string
  isLive: boolean
}

interface RadioContextValue {
  config: RadioConfig
  isPlaying: boolean
  isMuted: boolean
  isBarOpen: boolean
  statusMessage: string | null
  togglePlay: () => void
  toggleMute: () => void
  openBar: () => void
  closeBar: () => void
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
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isBarOpen, setIsBarOpen] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = isMuted
  }, [isMuted])

  const togglePlay = async () => {
    setIsBarOpen(true)
    setStatusMessage(null)

    if (!config.streamUrl) {
      setIsPlaying(false)
      setStatusMessage('Direct stream URL pending — listen on OnlineRadioBox.')
      return
    }

    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        if (audio.src !== config.streamUrl) {
          audio.src = config.streamUrl
        }
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
        setStatusMessage('Stream unavailable right now — open OnlineRadioBox.')
      }
    }
  }

  const toggleMute = () => setIsMuted((prev) => !prev)
  const openBar = () => setIsBarOpen(true)
  const closeBar = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPlaying(false)
    setIsBarOpen(false)
  }

  return (
    <RadioContext.Provider
      value={{
        config,
        isPlaying,
        isMuted,
        isBarOpen,
        statusMessage,
        togglePlay,
        toggleMute,
        openBar,
        closeBar,
      }}
    >
      {children}

      {/* Persistent HTML5 Audio element mounted in root layout */}
      <audio
        ref={audioRef}
        preload="none"
        onPause={() => setIsPlaying(false)}
        onPlaying={() => {
          setIsPlaying(true)
          setStatusMessage(null)
        }}
        onError={() => {
          setIsPlaying(false)
          setStatusMessage('Unable to connect to stream — try OnlineRadioBox.')
        }}
      />

      {/* Persistent Floating Radio Bar */}
      {config.isLive && isBarOpen && (
        <div
          role="region"
          aria-label="Success Online Radio Player"
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#D4A017]/40 bg-[#08172C]/95 text-white shadow-2xl backdrop-blur-md"
        >
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause Success Online Radio' : 'Play Success Online Radio'}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4A017] text-[#08172C] shadow hover:bg-[#E8B838] transition"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-red-300">
                    <span
                      className={`h-2 w-2 rounded-full bg-red-500 ${isPlaying ? 'animate-pulse' : ''}`}
                    />
                    24/7 Live
                  </span>
                  <span className="truncate font-semibold text-sm sm:text-base">
                    {config.stationName}
                  </span>
                </div>
                <p className="truncate text-xs text-slate-300">
                  {statusMessage || config.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {config.streamUrl && (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute radio' : 'Mute radio'}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}

              <a
                href={config.onlineRadioBoxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4A017]/40 bg-[#D4A017]/10 px-3 py-2 text-xs font-medium text-[#F5D061] hover:bg-[#D4A017]/20 transition"
              >
                <Radio className="h-3.5 w-3.5" />
                <span>OnlineRadioBox</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <button
                type="button"
                onClick={closeBar}
                aria-label="Close radio player"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </RadioContext.Provider>
  )
}
