const videoIdPattern = /^[a-zA-Z0-9_-]{11}$/

export function youtubeVideoId(input: string): string | null {
  const value = input.trim()
  if (videoIdPattern.test(value)) return value

  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`)
    if (!['https:', 'http:'].includes(url.protocol)) return null
    const host = url.hostname.replace(/^www\./, '')
    const [, route, video] = url.pathname.split('/')
    let id: string | null = null

    if (host === 'youtu.be') id = route
    else if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      if (route === 'watch') id = url.searchParams.get('v')
      if (['live', 'shorts', 'embed'].includes(route)) id = video
    }
    return id && videoIdPattern.test(id) ? id : null
  } catch {
    return null
  }
}
