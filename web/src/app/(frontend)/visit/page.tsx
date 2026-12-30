import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

const FALLBACK_IMAGES = [
  '/images/church/campus-dodoma.jpg',
  '/images/church/hero-worship.jpg',
  '/images/church/ministry-fellowship.jpg',
]

export default async function VisitPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const [settings, branchesRes] = await Promise.all([
    payload.findGlobal({ slug: 'church-settings', locale: lang, depth: 1 }),
    payload.find({ collection: 'church-branches', locale: lang, limit: 12, depth: 2 }),
  ])

  const branches = branchesRes.docs
  const activeBranches = branches.filter((b) => b.status !== 'planned')
  const plannedBranches = branches.filter((b) => b.status === 'planned')
  const hq = activeBranches.find((b) => b.status === 'headquarters') || activeBranches[0]

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-16 text-[#FFFFFF]">
        <img
          src="/images/church/campus-dodoma.jpg"
          alt="Success Chapel Campuses"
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
            {settings.visitPage?.heroHeading || (lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit')}
          </h1>
          {settings.visitPage?.heroSubtitle && (
            <p className="max-w-2xl text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
              {settings.visitPage.heroSubtitle}
            </p>
          )}
        </div>
      </section>

      {/* What to Expect (§8.2) */}
      {settings.visitPage?.whatToExpectBody && (
        <section className="container mx-auto mt-12">
          <div className="rounded-3xl border border-[#B8BCC1]/60 border-l-4 border-l-[#ED8D37] bg-[#B8BCC1]/10 p-7 sm:p-10 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {lang === 'sw' ? 'Mgeni kwa Mara ya Kwanza' : 'First-Time Visitors'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {settings.visitPage.whatToExpectHeading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/85 max-w-4xl">
              {settings.visitPage.whatToExpectBody}
            </p>
          </div>
        </section>
      )}

      {/* Headquarters Location (Dodoma HQ) */}
      <section className="container mx-auto mt-14 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Mahali pa Ibada' : 'Worship Location'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {lang === 'sw' ? 'Makao Makuu, Nyakati za Ibada & Mawasiliano' : 'Headquarters, Service Days & Contact'}
          </h2>
        </div>

        <div
          className={
            activeBranches.length === 1
              ? 'grid gap-8'
              : 'grid gap-8 lg:grid-cols-2'
          }
        >
          {activeBranches.map((b, idx) => {
            const imgUrl = getMediaUrl(b.heroImage, FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length])
            const cleanWa = b.whatsapp ? b.whatsapp.replace(/\D/g, '') : ''
            const isSingle = activeBranches.length === 1
            return (
              <div
                key={b.id}
                className={
                  isSingle
                    ? 'overflow-hidden rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm grid lg:grid-cols-12'
                    : 'overflow-hidden rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm flex flex-col'
                }
              >
                <div
                  className={
                    isSingle
                      ? 'relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-6 w-full overflow-hidden bg-[#0B5190]'
                      : 'relative aspect-[16/9] w-full overflow-hidden bg-[#0B5190]'
                  }
                >
                  <img src={imgUrl} alt={b.name} className="h-full w-full object-cover object-top" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#0B5190]/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F7E31D]">
                    {b.status === 'headquarters'
                      ? lang === 'sw'
                        ? 'Makao Makuu'
                        : 'Headquarters'
                      : lang === 'sw'
                        ? 'Tawi'
                        : 'Active Branch'}
                  </span>
                </div>

                <div
                  className={
                    isSingle
                      ? 'p-7 sm:p-10 lg:col-span-6 flex flex-col justify-between space-y-6'
                      : 'p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5'
                  }
                >
                  <div className="space-y-3">
                    <h3 className="text-2xl font-extrabold text-[#0B5190]">{b.name}</h3>
                    <p className="flex items-start gap-2 text-sm text-[#0B5190]/85">
                      <MapPin className="h-4 w-4 text-[#ED2027] shrink-0 mt-0.5" />
                      <span>{b.address || b.city}</span>
                    </p>
                    {b.campusPastor && (
                      <p className="text-sm font-semibold text-[#3086BA]">{b.campusPastor}</p>
                    )}

                    <div className="flex flex-wrap gap-4 pt-1 text-sm text-[#0B5190]">
                      {b.phone && (
                        <a
                          href={`tel:${b.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1.5 font-bold hover:text-[#3086BA]"
                        >
                          <Phone className="h-4 w-4 text-[#ED8D37]" />
                          <span>{b.phone}</span>
                        </a>
                      )}
                      {b.email && (
                        <a
                          href={`mailto:${b.email}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3086BA] hover:underline"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>{b.email}</span>
                        </a>
                      )}
                    </div>

                    {b.serviceTimes && b.serviceTimes.length > 0 && (
                      <ul className="space-y-1.5 border-t border-[#B8BCC1]/45 pt-4 text-sm text-[#0B5190]/85">
                        {b.serviceTimes.map((st, sIdx) => (
                          <li key={sIdx} className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-[#3086BA] shrink-0" />
                            <span className="capitalize font-bold text-[#0B5190]">{st.day}:</span>
                            <span>{st.label || st.time}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {b.googleMapsUrl && (
                      <a
                        href={b.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                      >
                        <MapPin className="h-4 w-4 text-[#F7E31D]" />
                        <span>{lang === 'sw' ? 'Pata Maelekezo' : 'Get Directions'}</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    )}
                    {cleanWa && (
                      <a
                        href={`https://wa.me/${cleanWa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B5190]/35 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#0B5190]/5 transition"
                      >
                        <MessageCircle className="h-4 w-4 text-[#3086BA]" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <Link
                      href={lang === 'sw' ? `/visit/${b.slug}?lang=sw` : `/visit/${b.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8BCC1]/70 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:border-[#0B5190] transition"
                    >
                      <span>{lang === 'sw' ? 'Ukurasa wa Tawi' : 'Campus Page'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Embedded Google Map for Dodoma HQ (§8.3) */}
      {hq?.googleMapsEmbedUrl && (
        <section className="container mx-auto mt-14">
          <div className="overflow-hidden rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#B8BCC1]/45 px-6 py-4">
              <div>
                <h3 className="text-base font-extrabold text-[#0B5190]">{hq.name}</h3>
                <p className="text-xs text-[#0B5190]/75">{hq.address}</p>
              </div>
              {hq.googleMapsUrl && (
                <a
                  href={hq.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B5190] px-4 py-2 text-xs font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition self-start sm:self-auto"
                >
                  <span>{lang === 'sw' ? 'Fungua Google Maps' : 'Open in Google Maps'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            <iframe
              title={hq.name}
              src={hq.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0"
            />
          </div>
        </section>
      )}

      {/* Planned 2027 Expansion Campuses (§8.1) */}
      {plannedBranches.length > 0 && (
        <section id="expansion" className="container mx-auto mt-16 space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {lang === 'sw' ? 'Upanuzi wa 2027' : '2027 National Expansion'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {settings.visitPage?.expansionHeading}
            </h2>
            {settings.visitPage?.expansionBody && (
              <p className="mt-2 text-sm text-[#0B5190]/80 leading-relaxed">
                {settings.visitPage.expansionBody}
              </p>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {plannedBranches.map((p) => (
              <Link
                key={p.id}
                href={lang === 'sw' ? `/visit/${p.slug}?lang=sw` : `/visit/${p.slug}`}
                className="group rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-xs hover:border-[#0B5190] transition space-y-2"
              >
                <span className="inline-block rounded-full bg-[#F7E31D]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#0B5190]">
                  {lang === 'sw' ? 'Mpango wa 2027' : 'Planned 2027'}
                </span>
                <h3 className="text-xl font-extrabold text-[#0B5190] group-hover:text-[#3086BA] transition">
                  {p.city}
                </h3>
                <p className="text-xs leading-relaxed text-[#0B5190]/75">{p.address}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
