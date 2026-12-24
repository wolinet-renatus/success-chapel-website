import React from 'react'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, BookOpen, Calendar, ExternalLink, FileText, Search, Youtube } from 'lucide-react'

import { LiteYouTubeEmbed } from '@/components/church/LiteYouTubeEmbed'

export const dynamic = 'force-dynamic'

const TOPICS = [
  { value: '', en: 'All Topics', sw: 'Mada Zote' },
  { value: 'faith', en: 'Faith', sw: 'Imani' },
  { value: 'prayer', en: 'Prayer', sw: 'Maombi' },
  { value: 'family', en: 'Family', sw: 'Familia' },
  { value: 'healing', en: 'Healing', sw: 'Uponyaji' },
  { value: 'stewardship', en: 'Stewardship', sw: 'Uwakili' },
  { value: 'worship', en: 'Worship', sw: 'Ibada' },
  { value: 'leadership', en: 'Leadership', sw: 'Uongozi' },
]

export default async function SermonsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; q?: string; topic?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'
  const query = (params?.q || '').trim()
  const topic = (params?.topic || '').trim()

  let sermons: Array<{
    id: string | number
    title: string
    youtubeVideoId: string
    thumbnailBanner?: { url?: string | null } | null
    speaker: string
    preachedDate: string
    scriptureReference?: string | null
    summary?: string | null
    topics?: string[] | null
    notesPdf?: { url?: string | null } | null
  }> = []

  let youtubeChannelUrl = 'https://www.youtube.com/@rev.dr.sakomayrick4464'
  let amazonBooksUrl =
    'https://www.amazon.com/s?k=Sako+Mayrick&i=stripbooks-intl-ship&crid=7UON78VAPRH3&sprefix=sako+mayrick%2Cstripbooks-intl-ship%2C699&ref=nb_sb_noss_1'
  let amazonBooksHeading = ''
  let amazonBooksDescription = ''
  let amazonBooksCtaLabel = ''
  let heroHeading = ''
  let heroDescription = ''

  try {
    const payload = await getPayload({ config: configPromise })
    const where: Where = {}
    if (query) {
      where.or = [
        { title: { contains: query } },
        { scriptureReference: { contains: query } },
        { speaker: { contains: query } },
      ]
    }
    if (topic) {
      where.topics = { in: [topic] }
    }

    const [sermonsRes, settingsRes] = await Promise.all([
      payload.find({
        collection: 'sermons',
        locale: lang,
        sort: '-preachedDate',
        limit: 24,
        depth: 1,
        ...(Object.keys(where).length > 0 ? { where } : {}),
      }),
      payload.findGlobal({ slug: 'church-settings', locale: lang }),
    ])

    sermons = sermonsRes.docs as unknown as typeof sermons
    if (settingsRes?.livestream?.youtubeChannelUrl) {
      youtubeChannelUrl = settingsRes.livestream.youtubeChannelUrl
    }
    heroHeading = settingsRes?.sermonsPage?.heroHeading || ''
    heroDescription = settingsRes?.sermonsPage?.heroDescription || ''
    const sermonsExtra = settingsRes?.sermonsPage as
      | {
          amazonBooksUrl?: string | null
          amazonBooksHeading?: string | null
          amazonBooksDescription?: string | null
          amazonBooksCtaLabel?: string | null
        }
      | undefined
    if (sermonsExtra?.amazonBooksUrl) amazonBooksUrl = sermonsExtra.amazonBooksUrl
    amazonBooksHeading = sermonsExtra?.amazonBooksHeading || ''
    amazonBooksDescription = sermonsExtra?.amazonBooksDescription || ''
    amazonBooksCtaLabel = sermonsExtra?.amazonBooksCtaLabel || ''
  } catch {
    // Graceful fallback
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-14 text-white">
        <img
          src="/images/church/hero-preaching.jpg"
          alt="Success Chapel Sermons Archive"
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
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {heroHeading || (lang === 'sw' ? 'Maktaba ya Mahubiri' : 'Sermon Library')}
          </h1>
          {heroDescription && (
            <p className="max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
              {heroDescription}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#ED8D37] transition"
            >
              <Youtube className="h-4 w-4" />
              <span>{lang === 'sw' ? 'Jiunge na YouTube Yetu' : 'Subscribe on YouTube'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {amazonBooksUrl && (
              <a
                href={amazonBooksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/35 bg-[#FFFFFF]/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B5190] transition backdrop-blur-xs"
              >
                <BookOpen className="h-4 w-4 text-[#F7E31D]" />
                <span>
                  {amazonBooksCtaLabel ||
                    (lang === 'sw' ? 'Vitabu Kwenye Amazon' : 'Books on Amazon')}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Search & Topic Filter Bar */}
      <section className="container mx-auto -mt-6 relative z-10">
        <form
          method="get"
          action="/sermons"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-md flex flex-col md:flex-row gap-3"
        >
          {lang === 'sw' && <input type="hidden" name="lang" value="sw" />}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder={
                lang === 'sw'
                  ? 'Tafuta kwa kichwa, andiko au mhubiri...'
                  : 'Search by sermon title, scripture, or speaker...'
              }
              className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-[#F7E31D] focus:outline-none"
            />
          </div>

          <select
            name="topic"
            defaultValue={topic}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 focus:border-[#F7E31D] focus:outline-none"
          >
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {lang === 'sw' ? t.sw : t.en}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="rounded-xl bg-[#0B5190] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#3086BA] transition cursor-pointer"
          >
            {lang === 'sw' ? 'Tafuta' : 'Filter'}
          </button>
        </form>
      </section>

      {/* Sermon Grid */}
      <section className="container mx-auto mt-10">
        {sermons.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-bold text-[#0B5190]">
              {lang === 'sw' ? 'Hakuna mahubiri yaliyopatikana.' : 'No sermons matched your filter.'}
            </p>
            <Link
              href={lang === 'sw' ? '/sermons?lang=sw' : '/sermons'}
              className="mt-3 inline-block text-sm font-semibold text-[#ED8D37] hover:underline"
            >
              {lang === 'sw' ? 'Onyesha mahubiri yote' : 'Show all sermons'}
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sermons.map((s) => (
              <article
                key={s.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-4">
                  <LiteYouTubeEmbed
                    videoId={s.youtubeVideoId}
                    fallbackUrl={youtubeChannelUrl}
                    thumbnailUrl={s.thumbnailBanner?.url}
                    title={s.title}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#ED8D37]" />
                        {new Date(s.preachedDate).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'Africa/Dar_es_Salaam',
                        })}
                      </span>
                      {s.scriptureReference && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0B5190]">
                          <BookOpen className="h-3.5 w-3.5 text-[#ED8D37]" />
                          {s.scriptureReference}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-[#0B5190]">{s.title}</h2>
                    {s.summary && (
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-3">{s.summary}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="font-medium text-slate-500">{s.speaker}</span>
                  {s.notesPdf?.url && (
                    <a
                      href={s.notesPdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#ED8D37] hover:underline"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>{lang === 'sw' ? 'Pakua Maelezo' : 'PDF Notes'}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Author's Books on Amazon Banner */}
      {amazonBooksUrl && (
        <section className="container mx-auto mt-14">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B5190] to-[#3086BA] p-7 sm:p-10 text-[#FFFFFF] shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F7E31D]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{lang === 'sw' ? 'Vitabu na Machapisho' : 'Published Books'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {amazonBooksHeading ||
                  (lang === 'sw'
                    ? 'Vitabu vya Rev. Dr. Sako Mayrick'
                    : 'Books by Rev. Dr. Sako Mayrick')}
              </h2>
              <p className="text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
                {amazonBooksDescription ||
                  (lang === 'sw'
                    ? 'Pata vitabu vya mafundisho ya Kikristo na ukuaji wa kiroho vilivyoandikwa na Mchungaji Kiongozi Rev. Dr. Sako Mayrick, vinapatikana kimataifa kupitia Amazon.'
                    : 'Explore published Christian teachings and spiritual growth books by Senior Pastor Rev. Dr. Sako Mayrick, available worldwide on Amazon.')}
              </p>
            </div>
            <a
              href={amazonBooksUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F7E31D] px-6 py-3.5 text-sm font-extrabold text-[#0B5190] shadow-md hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <BookOpen className="h-4 w-4" />
              <span>
                {amazonBooksCtaLabel ||
                  (lang === 'sw' ? 'Soma na Nunua Amazon' : 'View Books on Amazon')}
              </span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>
      )}
    </div>
  )
}
