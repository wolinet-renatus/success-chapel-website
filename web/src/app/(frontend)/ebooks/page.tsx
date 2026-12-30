import React from 'react'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, BookOpen, Calendar, ExternalLink, Globe, ShoppingBag } from 'lucide-react'

export const dynamic = 'force-dynamic'

const AMAZON_AUTHOR_URL =
  'https://www.amazon.com/s?k=Sako+Mayrick&i=stripbooks-intl-ship&crid=7UON78VAPRH3&sprefix=sako+mayrick%2Cstripbooks-intl-ship%2C699&ref=nb_sb_noss_1'

function getMediaUrl(media: unknown, fallback?: string | null): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback || '/images/church/books/risk-management-bedroom-to-boardroom.jpg'
}

interface BookDoc {
  id: string | number
  title: string
  slug: string
  author?: string | null
  publicationDate?: string | null
  language?: 'en' | 'sw' | null
  summary?: string | null
  coverImage?: unknown
  coverImageUrl?: string | null
  kindlePrice?: string | null
  paperbackPrice?: string | null
  hardcoverPrice?: string | null
  kindleUrl?: string | null
  paperbackUrl?: string | null
  hardcoverUrl?: string | null
  featured?: boolean | null
}

export default async function EbooksPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; filter?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'
  const filter = params?.filter === 'en' || params?.filter === 'sw' ? params.filter : 'all'

  let books: BookDoc[] = []
  let amazonBooksUrl = AMAZON_AUTHOR_URL

  try {
    const payload = await getPayload({ config: configPromise })
    const where: Where = {}
    if (filter === 'en' || filter === 'sw') {
      where.language = { equals: filter }
    }

    const [booksRes, settingsRes] = await Promise.all([
      payload.find({
        collection: 'books' as never,
        locale: lang,
        sort: 'sortOrder',
        limit: 50,
        depth: 1,
        ...(Object.keys(where).length > 0 ? { where } : {}),
      }),
      payload.findGlobal({ slug: 'church-settings', locale: lang }),
    ])

    books = booksRes.docs as unknown as BookDoc[]
    const urlFromCms = (settingsRes?.sermonsPage as { amazonBooksUrl?: string | null } | undefined)
      ?.amazonBooksUrl
    if (urlFromCms) amazonBooksUrl = urlFromCms
  } catch {
    // Graceful fallback if DB is temporarily unreachable
  }

  const filterHref = (nextFilter: 'all' | 'en' | 'sw') => {
    const q = new URLSearchParams()
    if (lang === 'sw') q.set('lang', 'sw')
    if (nextFilter !== 'all') q.set('filter', nextFilter)
    const qs = q.toString()
    return qs ? `/ebooks?${qs}` : '/ebooks'
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Page Hero — Compact 2-column split matching /radio */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B5190] via-[#0B5190] to-[#3086BA] pt-7 pb-12 sm:pt-9 sm:pb-14 text-[#FFFFFF]">
        <div className="container relative mx-auto grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <Link
              href={lang === 'sw' ? '/?lang=sw' : '/'}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
            </Link>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F7E31D]/60 bg-black/25 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F7E31D]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{lang === 'sw' ? 'Maktaba ya Vitabu vya Amazon' : 'Amazon Books Gallery'}</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {lang === 'sw'
                ? 'Vitabu vya Rev. Dr. Sako Mayrick'
                : 'Books & eBooks by Rev. Dr. Sako Mayrick'}
            </h1>
            <p className="max-w-2xl text-sm text-[#FFFFFF]/90 leading-relaxed">
              {lang === 'sw'
                ? 'Chunguza vitabu vya mafundisho ya imani, uongozi, fedha, ndoa na maombi. Bonyeza kitabu chochote kununua au kusoma moja kwa moja kwenye Amazon (Kindle, Paperback na Hardcover).'
                : 'Browse published Christian books on faith, leadership, governance, wealth, marriage, and prayer. Click any edition to view and order directly on Amazon (Kindle, Paperback, and Hardcover).'}
            </p>
            <div className="pt-1">
              <a
                href={amazonBooksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-4 py-2.5 text-sm font-extrabold text-[#0B5190] shadow-md hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {lang === 'sw' ? 'Tazama Vitabu Vyote Amazon' : 'View Full Catalog on Amazon'}
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[230px] lg:ml-auto lg:mr-0 overflow-hidden rounded-2xl border-2 border-[#FFFFFF]/25 bg-[#0B5190] shadow-2xl">
              <img
                src="/api/media/file/scc-risk-management-cover-hd.jpg"
                alt="Risk Management: From Bedroom to Boardroom Governance by Rev. Dr. Sako Mayrick"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="container mx-auto -mt-6 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-4 shadow-md">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', en: 'All Books', sw: 'Vitabu Vyote' },
                { key: 'en', en: 'English Editions', sw: 'Kiingereza' },
                { key: 'sw', en: 'Kiswahili Editions', sw: 'Kiswahili' },
              ] as const
            ).map((opt) => {
              const active = filter === opt.key
              return (
                <Link
                  key={opt.key}
                  href={filterHref(opt.key)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    active
                      ? 'bg-[#0B5190] text-[#FFFFFF] shadow-xs'
                      : 'bg-slate-100 text-[#0B5190] hover:bg-[#3086BA]/15'
                  }`}
                >
                  {lang === 'sw' ? opt.sw : opt.en}
                </Link>
              )
            })}
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            {books.length} {lang === 'sw' ? 'vitabu vinapatikana' : books.length === 1 ? 'book available' : 'books available'}
          </p>
        </div>
      </section>

      {/* Book Gallery Grid */}
      <section className="container mx-auto mt-10">
        {books.length === 0 ? (
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-12 text-center space-y-3">
            <BookOpen className="mx-auto h-10 w-10 text-[#3086BA]" />
            <p className="text-lg font-bold text-[#0B5190]">
              {lang === 'sw' ? 'Hakuna vitabu vilivyopatikana kwa sasa.' : 'No books matched your filter.'}
            </p>
            <a
              href={amazonBooksUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ED8D37] hover:underline"
            >
              <span>{lang === 'sw' ? 'Fungua duka la Amazon' : 'Browse on Amazon'}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book) => {
              const cover = getMediaUrl(book.coverImage, book.coverImageUrl)
              const primaryUrl =
                book.kindleUrl || book.paperbackUrl || book.hardcoverUrl || amazonBooksUrl
              const editionLabel =
                book.language === 'sw'
                  ? lang === 'sw'
                    ? 'Kiswahili'
                    : 'Kiswahili'
                  : lang === 'sw'
                    ? 'Kiingereza'
                    : 'English'

              return (
                <article
                  key={book.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-xs transition hover:border-[#0B5190] hover:shadow-lg"
                >
                  {/* Cover Thumbnail */}
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-slate-50 p-3"
                    aria-label={`View ${book.title} on Amazon`}
                  >
                    <img
                      src={cover}
                      alt={book.title}
                      loading="lazy"
                      className="max-h-full max-w-full rounded-md object-contain shadow-md transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ${
                        book.language === 'sw'
                          ? 'bg-[#ED8D37] text-[#FFFFFF]'
                          : 'bg-[#0B5190] text-[#F7E31D]'
                      }`}
                    >
                      <Globe className="h-3 w-3" />
                      {editionLabel}
                    </span>
                  </a>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-base font-extrabold text-[#0B5190] leading-snug hover:text-[#3086BA] transition line-clamp-2"
                      >
                        {book.title}
                      </a>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 font-medium">
                        <span>{book.author || 'Rev. Dr. Sako Mayrick'}</span>
                        {book.publicationDate && (
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Calendar className="h-3 w-3 text-[#ED8D37]" />
                            {book.publicationDate}
                          </span>
                        )}
                      </div>
                      {book.summary && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {book.summary}
                        </p>
                      )}
                    </div>

                    {/* Format Buttons (Direct to Amazon) */}
                    <div className="space-y-2 border-t border-slate-100 pt-3">
                      {book.kindleUrl && (
                        <a
                          href={book.kindleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-between rounded-xl bg-[#0B5190] px-3.5 py-2 text-xs font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                        >
                          <span>Kindle eBook</span>
                          <span className="inline-flex items-center gap-1 text-[#F7E31D]">
                            {book.kindlePrice || (lang === 'sw' ? 'Tazama' : 'View')}
                            <ExternalLink className="h-3 w-3" />
                          </span>
                        </a>
                      )}
                      {book.paperbackUrl && (
                        <a
                          href={book.paperbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-between rounded-xl border border-[#0B5190]/30 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:border-[#0B5190] hover:bg-[#0B5190]/5 transition"
                        >
                          <span>Paperback</span>
                          <span className="inline-flex items-center gap-1 text-[#ED8D37]">
                            {book.paperbackPrice || (lang === 'sw' ? 'Tazama' : 'View')}
                            <ExternalLink className="h-3 w-3" />
                          </span>
                        </a>
                      )}
                      {book.hardcoverUrl && (
                        <a
                          href={book.hardcoverUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-between rounded-xl border border-[#B8BCC1]/70 bg-white px-3.5 py-2 text-xs font-bold text-[#0B5190] hover:border-[#0B5190] hover:bg-slate-50 transition"
                        >
                          <span>Hardcover</span>
                          <span className="inline-flex items-center gap-1 text-[#3086BA]">
                            {book.hardcoverPrice || (lang === 'sw' ? 'Tazama' : 'View')}
                            <ExternalLink className="h-3 w-3" />
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
