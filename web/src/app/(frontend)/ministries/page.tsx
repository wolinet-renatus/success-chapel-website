import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

const FALLBACK_IMAGES = [
  '/images/church/ministry-fellowship.jpg',
  '/images/church/hero-worship.jpg',
  '/images/church/campus-dodoma.jpg',
  '/images/church/ministry-youth.jpg',
  '/images/church/ministry-children.jpg',
  '/images/church/hero-prayer.jpg',
]

export default async function MinistriesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const [settings, ministriesRes] = await Promise.all([
    payload.findGlobal({ slug: 'church-settings', locale: lang }),
    payload.find({
      collection: 'ministries',
      locale: lang,
      where: { isOperational: { equals: true } },
      sort: 'sortOrder',
      limit: 24,
      depth: 2,
    }),
  ])

  const ministries = ministriesRes.docs

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B5190] via-[#0B5190] to-[#3086BA] py-8 sm:py-10 text-[#FFFFFF]">
        <div className="container relative mx-auto grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <Link
              href={lang === 'sw' ? '/?lang=sw' : '/'}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
            </Link>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {settings.ministriesPage?.heroHeading || (lang === 'sw' ? 'Huduma za Kanisa' : 'Ministries & Service Teams')}
            </h1>
            {settings.ministriesPage?.heroDescription && (
              <p className="max-w-2xl text-sm text-[#FFFFFF]/90 leading-relaxed">
                {settings.ministriesPage.heroDescription}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md lg:ml-auto lg:mr-0 overflow-hidden rounded-2xl border-2 border-[#FFFFFF]/25 bg-[#FFFFFF]/10 shadow-xl">
              <img
                src="/api/media/file/scc-leadership-team-stage-hd.jpg"
                alt="Success Chapel Ministries & Leadership Team"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto mt-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m, idx) => {
            const imgUrl = getMediaUrl(m.coverImage, FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length])
            const baseHref = m.customHref || `/ministries/${m.slug}`
            const href = lang === 'sw' && !baseHref.includes('?') ? `${baseHref}?lang=sw` : baseHref
            return (
              <Link
                key={m.id}
                href={href}
                className="group overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-xs hover:border-[#0B5190] hover:shadow-md transition flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B5190]">
                  <img
                    src={imgUrl}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0B5190] group-hover:text-[#3086BA] transition">
                      {m.name}
                    </h2>
                    {m.shortSummary && (
                      <p className="mt-2 text-sm leading-relaxed text-[#0B5190]/80">
                        {m.shortSummary}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#B8BCC1]/40 pt-3 text-xs">
                    {m.meetingSchedule ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#3086BA]">
                        <Clock className="h-3.5 w-3.5 text-[#ED8D37]" />
                        <span>{m.meetingSchedule}</span>
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 font-bold text-[#0B5190]">
                      <span>{lang === 'sw' ? 'Jiunge' : 'Explore'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
