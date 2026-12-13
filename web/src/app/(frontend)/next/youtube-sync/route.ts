import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'

function decodeXml(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72)
}

/**
 * Zero-quota YouTube RSS Sermon Sync (ToR Sec. 4.2)
 * Trigger via cron or admin: POST /next/youtube-sync with Authorization: Bearer <CRON_SECRET>
 */
export async function POST(req: Request) {
  const cronSecret = process.env.CRON_SECRET
  const authHeader = req.headers.get('authorization')

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = (await payload.findGlobal({ slug: 'church-settings' })) as {
      livestream?: { youtubeChannelId?: string | null }
    }

    const channelId = settings?.livestream?.youtubeChannelId?.trim()
    if (!channelId) {
      return NextResponse.json(
        {
          error:
            'youtubeChannelId is not set in Church Settings. Add the UC... channel ID for @rev.dr.sakomayrick4464 in /admin.',
        },
        { status: 400 },
      )
    }

    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`
    const res = await fetch(feedUrl, { next: { revalidate: 0 } })
    if (!res.ok) {
      return NextResponse.json(
        { error: `YouTube RSS feed returned HTTP ${res.status}` },
        { status: 502 },
      )
    }

    const xml = await res.text()
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 15)

    let created = 0
    let skipped = 0

    for (const match of entries) {
      const block = match[1]
      const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim()
      const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1]
      const published = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim()

      if (!videoId || !rawTitle) continue
      const title = decodeXml(rawTitle)

      const existing = await payload.find({
        collection: 'sermons',
        where: { youtubeVideoId: { equals: videoId } },
        limit: 1,
      })

      if (existing.docs.length > 0) {
        skipped++
        continue
      }

      await payload.create({
        collection: 'sermons',
        locale: 'en',
        data: {
          title,
          slug: `${slugify(title)}-${videoId.slice(0, 6).toLowerCase()}`,
          youtubeVideoId: videoId,
          speaker: 'Rev. Dr. Sako Mayrick',
          preachedDate: published || new Date().toISOString(),
          language: 'bilingual',
          featured: false,
        },
      })
      created++
    }

    return NextResponse.json({ ok: true, created, skipped })
  } catch (err) {
    console.error('[youtube-sync POST]', err)
    return NextResponse.json({ error: 'YouTube sync failed.' }, { status: 500 })
  }
}
