import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

const BOT_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|twitterbot|linkedinbot|preview|lighthouse|headless|curl|wget|python-requests|go-http-client|uptime|pingdom|monitor/i

function detectDevice(ua: string): 'mobile' | 'tablet' | 'desktop' {
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return 'tablet'
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile|wpdesktop/i.test(ua)) return 'mobile'
  return 'desktop'
}

const ALLOWED_EXACT_PATHS = new Set([
  '/',
  '/about',
  '/sermons',
  '/radio',
  '/events',
  '/events/gallery',
  '/ministries',
  '/bible-school',
  '/ebooks',
  '/visit',
  '/give',
  '/community',
  '/posts',
  '/search',
])

const ALLOWED_PREFIXES = ['/ministries/', '/visit/', '/sermons/', '/events/', '/posts/']

const SPAM_RE =
  /casino|vegas|betting|poker|slots|roulette|blackjack|gambl|crypto|viagra|wp-admin|wp-login|wp-content|xmlrpc|\.php|\.env/i

function cleanPath(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim().split('?')[0]?.split('#')[0]?.replace(/\/+$/, '') || '/'
  if (!trimmed.startsWith('/')) return null
  if (SPAM_RE.test(trimmed)) return null
  if (
    ALLOWED_EXACT_PATHS.has(trimmed) ||
    ALLOWED_PREFIXES.some((prefix) => trimmed.startsWith(prefix))
  ) {
    return trimmed.slice(0, 180)
  }
  return null
}

function cleanReferrer(raw: unknown, host: string): string {
  if (typeof raw !== 'string' || !raw.trim()) return 'Direct'
  try {
    const u = new URL(raw)
    const refHost = u.hostname.replace(/^www\./, '').toLowerCase()
    const ownHost = host.replace(/^www\./, '').toLowerCase()
    if (!refHost || refHost === ownHost) return 'Internal'
    return refHost.slice(0, 120)
  } catch {
    return 'Direct'
  }
}

export async function POST(req: Request) {
  try {
    const ua = req.headers.get('user-agent') || ''
    if (!ua || BOT_RE.test(ua)) {
      return new NextResponse(null, { status: 204 })
    }

    const body = (await req.json().catch(() => ({}))) as {
      path?: unknown
      locale?: unknown
      referrer?: unknown
    }

    const path = cleanPath(body.path)
    if (!path) {
      return new NextResponse(null, { status: 204 })
    }

    const locale: 'en' | 'sw' = body.locale === 'sw' ? 'sw' : 'en'
    const device = detectDevice(ua)
    const host = req.headers.get('host') || ''
    const referrer = cleanReferrer(body.referrer, host)

    const ip =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      '0.0.0.0'
    const dayKey = new Date().toISOString().slice(0, 10)
    const salt = process.env.PAYLOAD_SECRET || 'scc-analytics'
    const sessionHash = crypto
      .createHash('sha256')
      .update(`${dayKey}|${ip}|${ua}|${salt}`)
      .digest('hex')
      .slice(0, 24)

    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'page-views' as never,
      overrideAccess: true,
      data: {
        path,
        locale,
        device,
        referrer,
        sessionHash,
        visitedAt: new Date().toISOString(),
      } as never,
    })

    return new NextResponse(null, { status: 204 })
  } catch {
    // Analytics must never interrupt visitor experience
    return new NextResponse(null, { status: 204 })
  }
}
