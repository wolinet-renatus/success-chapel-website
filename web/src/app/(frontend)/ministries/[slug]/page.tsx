import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Clock, Users } from 'lucide-react'
import { ConnectionCardForm } from '@/components/church/ConnectionCardForm'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

export default async function MinistryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const { slug } = await params
  const sp = await searchParams
  const lang: 'en' | 'sw' = sp?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'ministries',
    where: { slug: { equals: slug } },
    locale: lang,
    limit: 1,
    depth: 2,
  })

  const ministry = res.docs[0]
  if (!ministry) notFound()

  const imgUrl = getMediaUrl(ministry.coverImage, '/images/church/ministry-fellowship.jpg')

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      <section className="relative overflow-hidden bg-[#0B5190] py-16 text-[#FFFFFF]">
        <img
          src={imgUrl}
          alt={ministry.name}
          className="absolute inset-0 h-full w-full object-cover object-top opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/42 to-black/15" />

        <div className="container relative mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/ministries?lang=sw' : '/ministries'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Huduma Zote' : 'All Ministries'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{ministry.name}</h1>
          {ministry.shortSummary && (
            <p className="max-w-2xl text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
              {ministry.shortSummary}
            </p>
          )}
        </div>
      </section>

      <section className="container mx-auto mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 shadow-sm">
            <img src={imgUrl} alt={ministry.name} className="aspect-[16/10] w-full object-cover" />
          </div>

          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Kuhusu Huduma Hii' : 'About This Ministry'}
            </h2>
            {ministry.shortSummary && (
              <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {ministry.shortSummary}
              </p>
            )}
            <div className="space-y-2 border-t border-[#B8BCC1]/40 pt-4 text-sm">
              {ministry.meetingSchedule && (
                <p className="flex items-center gap-2 text-[#0B5190]">
                  <Clock className="h-4 w-4 text-[#ED8D37] shrink-0" />
                  <span className="font-semibold">{ministry.meetingSchedule}</span>
                </p>
              )}
              {ministry.leaderName && (
                <p className="flex items-center gap-2 text-[#0B5190]">
                  <Users className="h-4 w-4 text-[#3086BA] shrink-0" />
                  <span>
                    <strong>{ministry.leaderName}</strong>
                    {ministry.leaderRole ? ` — ${ministry.leaderRole}` : ''}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-[#0B5190] p-6 sm:p-8 text-[#FFFFFF] shadow-lg space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">
            {lang === 'sw' ? 'Jiunge na Huduma Hii' : 'Join This Ministry'}
          </p>
          <h2 className="text-2xl font-extrabold">
            {lang === 'sw'
              ? `Ungana na ${ministry.name}`
              : `Connect With ${ministry.name}`}
          </h2>
          <p className="text-sm text-[#FFFFFF]/85">
            {lang === 'sw'
              ? 'Jaza fomu hii na timu ya huduma itawasiliana nawe.'
              : 'Send your details below and our ministry leadership team will reach out to welcome you.'}
          </p>
          <ConnectionCardForm lang={lang} defaultSubject={`Join Ministry: ${ministry.name}`} />
        </div>
      </section>
    </div>
  )
}
