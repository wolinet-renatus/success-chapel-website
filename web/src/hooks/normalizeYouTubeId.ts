import type { FieldHook } from 'payload'

/**
 * Accepts either a raw 11-character YouTube Video ID or a full YouTube URL
 * (watch?v=..., youtu.be/..., /embed/..., /live/...) and normalizes it to the 11-char ID.
 */
export const normalizeYouTubeId: FieldHook = ({ value }) => {
  if (typeof value !== 'string') return value
  const trimmed = value.trim()
  if (!trimmed) return trimmed

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed
  }

  const match = trimmed.match(
    /(?:v=|youtu\.be\/|\/embed\/|\/live\/|\/shorts\/)([a-zA-Z0-9_-]{11})/,
  )
  return match ? match[1] : trimmed
}
