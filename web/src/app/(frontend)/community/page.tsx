import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, HandHeart, MessageCircle, MessageSquareHeart, Quote, Users } from 'lucide-react'
import { ConnectionCardForm } from '@/components/church/ConnectionCardForm'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

const FALLBACK_MINISTRY_IMAGES = [
  '/images/church/ministry-fellowship.jpg',
  '/images/church/ministry-youth.jpg',
  '/images/church/ministry-children.jpg',
  '/images/church/hero-worship.jpg',
  '/images/church/campus-dodoma.jpg',
]

export default async function CommunityPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const [settings, ministriesRes, testimoniesRes] = await Promise.all([
    payload.findGlobal({ slug: 'church-settings', locale: lang, depth: 1 }),
    payload.find({
      collection: 'ministries',
      locale: lang,
      sort: 'sortOrder',
      limit: 12,
      depth: 2,
    }),
    payload.find({
      collection: 'testimonies',
      locale: lang,
      where: { moderationStatus: { equals: 'approved' } },
      sort: '-createdAt',
      limit: 6,
    }),
  ])

  const ministries = ministriesRes.docs
  const testimonies = testimoniesRes.docs

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-16 text-[#FFFFFF]">
        <img
          src="/images/church/ministry-fellowship.jpg"
          alt="Success Chapel Community & Fellowship"
          className="absolute inset-0 h-full w-full object-cover object-[center_22%] opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/42 to-black/15" />

        <div className="container relative mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF]/15 px-3 py-1 text-xs font-bold text-[#F7E31D]">
            <HandHeart className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Maombi, Ushirika na Huduma' : 'Prayer, Care & Fellowship'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Jamii & Maombi ya Kichungaji' : 'Community, Prayer & Care'}
          </h1>
          {settings.communityOverview && (
            <p className="max-w-3xl text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
              {settings.communityOverview}
            </p>
          )}
        </div>
      </section>

      {/* Ministries Directory (CMS Ministries Collection) */}
      <section className="container mx-auto mt-14">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {lang === 'sw' ? 'Huduma za Kanisa' : 'Church Ministries'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Pata Nafasi Yako Katika Familia' : 'Find Your Place in the Family'}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5190]/75">
            <Users className="h-4 w-4 text-[#ED8D37]" />
            <span>
              {ministries.length}{' '}
              {lang === 'sw' ? 'huduma zinazoendelea' : 'active ministries'}
            </span>
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m, idx) => {
            const imgUrl = getMediaUrl(
              m.coverImage,
              FALLBACK_MINISTRY_IMAGES[idx % FALLBACK_MINISTRY_IMAGES.length],
            )
            return (
              <div
                key={m.id}
                className="overflow-hidden rounded-2xl border border-[#B8BCC1]/55 bg-[#FFFFFF] shadow-xs flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B5190]">
                  <img src={imgUrl} alt={m.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#0B5190]">{m.name}</h3>
                    {m.shortSummary && (
                      <p className="mt-1.5 text-sm text-[#0B5190]/80 leading-relaxed">
                        {m.shortSummary}
                      </p>
                    )}
                  </div>
                  {m.meetingSchedule && (
                    <p className="text-xs font-semibold text-[#3086BA] border-t border-[#B8BCC1]/40 pt-3">
                      {m.meetingSchedule}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Approved Testimonies (CMS Testimonies Collection) */}
      {testimonies.length > 0 && (
        <section className="mt-16 bg-[#B8BCC1]/15 py-14">
          <div className="container mx-auto">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {lang === 'sw' ? 'Shuhuda za Waamini' : 'Stories of Faith'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Shuhuda za Mungu Kazini' : 'Testimonies from Our Community'}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonies.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] p-6 shadow-xs space-y-3"
                >
                  <Quote className="h-6 w-6 text-[#3086BA]" />
                  <h3 className="text-base font-bold text-[#0B5190]">{t.title}</h3>
                  <p className="text-sm text-[#0B5190]/80 leading-relaxed">{t.story}</p>
                  <div className="pt-2 text-xs font-semibold text-[#ED8D37]">{t.authorName}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4.1 Prayer and Care Form */}
      <section id="prayer" className="container mx-auto mt-16 grid gap-10 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ED2027]">
            <MessageSquareHeart className="h-4 w-4" />
            <span>{lang === 'sw' ? 'Maombi na Huduma ya Kichungaji' : 'Prayer & Pastoral Care'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Hupaswi Kutembea Peke Yako' : 'You Do Not Have to Walk Alone'}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/80">
            {settings.communityOverview ||
              'Our pastoral staff and prayer team are here to stand with you in confidential prayer and face-to-face ministry.'}
          </p>
          <a
            href="https://chat.whatsapp.com/Fk94jMuciNd6kVT9hqxaUq?s=sh&p=a&iam=2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-5 py-3 text-sm font-bold text-[#FFFFFF] shadow-sm hover:bg-[#3086BA] transition"
          >
            <MessageCircle className="h-4 w-4 text-[#F7E31D]" />
            <span>
              {lang === 'sw'
                ? 'Jiunge na Kundi la Maombi (WhatsApp)'
                : 'Join Our Prayer Group (WhatsApp)'}
            </span>
          </a>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
          <ConnectionCardForm lang={lang} />
        </div>
      </section>
    </div>
  )
}
