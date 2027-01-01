import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Radio,
  Youtube,
} from 'lucide-react'

import { ConnectionCardForm } from '@/components/church/ConnectionCardForm'
import { EventsSlider } from '@/components/church/EventsSlider'
import { HeroSlider, type CmsHeroSlide } from '@/components/church/HeroSlider'
import { LiteYouTubeEmbed } from '@/components/church/LiteYouTubeEmbed'
import { RadioListenButton } from '@/components/church/RadioListenButton'

export const dynamic = 'force-dynamic'

function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url
  const match = url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

const FALLBACK_MINISTRY_IMAGES = [
  '/images/church/ministry-fellowship.jpg',
  '/images/church/hero-worship.jpg',
  '/images/church/campus-dodoma.jpg',
  '/images/church/ministry-youth.jpg',
  '/images/church/ministry-children.jpg',
  '/images/church/hero-prayer.jpg',
]

const FALLBACK_BRANCH_IMAGES = [
  '/images/church/campus-dodoma.jpg',
  '/images/church/hero-worship.jpg',
  '/images/church/ministry-fellowship.jpg',
]

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })

  const [settings, radioSettings, sermonsRes, eventsRes, ministriesRes, branchesRes] =
    await Promise.all([
      payload.findGlobal({ slug: 'church-settings', locale: lang, depth: 2 }),
      payload.findGlobal({ slug: 'radio-settings', locale: lang, depth: 1 }),
      payload.find({
        collection: 'sermons',
        locale: lang,
        sort: '-preachedDate',
        limit: 3,
        depth: 1,
      }),
      payload.find({
        collection: 'events',
        locale: lang,
        sort: 'startDate',
        limit: 6,
        depth: 2,
      }),
      payload.find({
        collection: 'ministries',
        locale: lang,
        where: { isOperational: { equals: true } },
        sort: 'sortOrder',
        limit: 6,
        depth: 2,
      }),
      payload.find({
        collection: 'church-branches',
        locale: lang,
        limit: 6,
        depth: 2,
      }),
    ])

  const youtubeChannelUrl =
    settings.livestream?.youtubeChannelUrl || 'https://www.youtube.com/@rev.dr.sakomayrick4464'
  const isLiveNow = Boolean(settings.livestream?.isLiveNow)
  const welcomeVideoId = extractYouTubeId(settings.pastorWelcome?.welcomeVideoUrl)
  const pastorPhotoUrl = getMediaUrl(
    settings.pastorWelcome?.pastorPhoto,
    '/images/church/welcome-photo.jpg',
  )
  const latestSermon = sermonsRes.docs[0]
  const upcomingEvents = eventsRes.docs
  const cmsMinistries = ministriesRes.docs
  const allBranches = branchesRes.docs
  const activeBranches = allBranches.filter((b) => b.status !== 'planned')
  const plannedBranches = allBranches.filter((b) => b.status === 'planned')

  const heroSlides: CmsHeroSlide[] = (settings.heroSlides || []).map((s, idx) => {
    const slideAny = s as typeof s & {
      video?: unknown
      fallbackVideoPath?: string | null
    }
    const videoUrl = getMediaUrl(slideAny.video, slideAny.fallbackVideoPath || '')
    return {
      id: s.id || `slide-${idx}`,
      image: getMediaUrl(
        s.image,
        s.fallbackImagePath || FALLBACK_BRANCH_IMAGES[idx % FALLBACK_BRANCH_IMAGES.length],
      ),
      video: videoUrl || null,
      alt: `${s.title} ${s.highlight}`.trim(),
      badge: s.badge || '',
      title: s.title || '',
      highlight: s.highlight || '',
      subtitle: s.subtitle || '',
    }
  })

  const nextStepsTiles = settings.nextSteps?.tiles || []
  const bank = settings.bankTransferDetails
  const whatsappUrl =
    settings.socialLinks?.whatsapp ||
    (settings.primaryContact?.whatsappNumber
      ? `https://wa.me/${settings.primaryContact.whatsappNumber.replace(/\D/g, '')}`
      : 'https://wa.me/255758531973')

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B5190]">
      {/* Reserve the sticky header's h-20 row and bottom border. */}
      <div className="flex min-h-[calc(100svh-5rem-1px)] flex-col">
        {/* Live Banner (ToR A.1 — Official SCC Crimson Red) */}
        {isLiveNow && (
          <div className="bg-[#ED2027] text-[#FFFFFF]">
            <div className="container mx-auto flex flex-wrap items-center justify-center gap-3 py-2.5 text-center text-sm font-semibold">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F7E31D] animate-pulse" />
                {lang === 'sw' ? 'TUKO MUBASHARA SASA — Jiunge na Ibada' : 'WE ARE LIVE NOW — Join Worship'}
              </span>
              <a
                href={settings.livestream?.liveStreamUrl || youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-bold text-[#ED2027] hover:bg-[#F7E31D] hover:text-[#0B5190] transition"
              >
                {lang === 'sw' ? 'Tazama Mubashara' : 'Watch Live'}
              </a>
            </div>
          </div>
        )}

        {/* ZONE 2: PHOTOGRAPHIC HERO SLIDER (100% CMS ChurchSettings.heroSlides) */}
        <HeroSlider lang={lang} youtubeChannelUrl={youtubeChannelUrl} slides={heroSlides} />
      </div>

      {/* ZONE 3: SENIOR PASTOR'S WELCOME (Official Excerpt + Waist-Up Portrait + Read Full Welcome) */}
      <section id="welcome" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
        <div className="container mx-auto grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Ujumbe wa Mchungaji Kiongozi' : "Senior Pastor's Welcome"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B5190] tracking-tight leading-tight">
              {settings.pastorWelcome?.greetingHeading}
            </h2>
            {settings.pastorWelcome?.greetingSummary && (
              <p className="text-base leading-relaxed text-[#0B5190]/85">
                {settings.pastorWelcome.greetingSummary}
              </p>
            )}
            <div className="pt-2 border-t border-[#B8BCC1]/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="font-extrabold text-[#0B5190]">
                  {settings.pastorWelcome?.pastorName}
                </div>
                <div className="text-xs font-semibold text-[#3086BA]">
                  {settings.pastorWelcome?.pastorTitle}
                </div>
              </div>
              <Link
                href={lang === 'sw' ? '/about?lang=sw#welcome' : '/about#welcome'}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-5 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition self-start sm:self-auto"
              >
                <span>{lang === 'sw' ? 'Soma Ujumbe Kamili' : 'Read the Full Welcome'}</span>
                <ArrowRight className="h-4 w-4 text-[#F7E31D]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {welcomeVideoId ? (
              <LiteYouTubeEmbed
                videoId={welcomeVideoId}
                title={
                  lang === 'sw'
                    ? 'Video ya Makaribisho — Rev. Dr. Sako Mayrick'
                    : 'Welcome Message — Rev. Dr. Sako Mayrick'
                }
              />
            ) : (
              <div className="mx-auto max-w-sm overflow-hidden rounded-2xl shadow-xl border border-[#B8BCC1]/60 bg-[#FFFFFF]">
                <img
                  src={pastorPhotoUrl}
                  alt={`${settings.pastorWelcome?.pastorName || 'Rev. Dr. Sako Mayrick'} — ${settings.pastorWelcome?.pastorTitle || ''}`}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ZONE 4: MEDIA BAND — Latest Sermon & Success Online Radio */}
      <section id="sermons" className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {settings.mediaBand?.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {settings.mediaBand?.heading}
              </h2>
            </div>
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] hover:text-[#ED2027]"
            >
              <span>{lang === 'sw' ? 'Tembelea YouTube Yetu' : 'Subscribe on YouTube'}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Latest Sermon Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ED2027]/10 px-3 py-1 text-xs font-bold text-[#ED2027]">
                    <Youtube className="h-3.5 w-3.5" />
                    {lang === 'sw' ? 'Hubiri la Hivi Karibuni' : 'Latest Sermon'}
                  </span>
                  {latestSermon?.scriptureReference && (
                    <span className="text-xs font-semibold text-[#3086BA] truncate max-w-[60%]">
                      {latestSermon.scriptureReference}
                    </span>
                  )}
                </div>

                {latestSermon && (
                  <LiteYouTubeEmbed
                    videoId={latestSermon.youtubeVideoId}
                    fallbackUrl={youtubeChannelUrl}
                    thumbnailUrl={
                      latestSermon.thumbnailBanner &&
                      typeof latestSermon.thumbnailBanner === 'object'
                        ? latestSermon.thumbnailBanner.url
                        : null
                    }
                    title={latestSermon.title}
                  />
                )}

                <div>
                  {latestSermon && (
                    <h3 className="text-xl font-bold text-[#0B5190]">{latestSermon.title}</h3>
                  )}
                  {settings.mediaBand?.sermonCardIntro && (
                    <p className="mt-1.5 text-sm text-[#0B5190]/80 leading-relaxed">
                      {settings.mediaBand.sermonCardIntro}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#B8BCC1]/40 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#3086BA]">
                  {latestSermon?.speaker || settings.pastorWelcome?.pastorName}
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={lang === 'sw' ? '/ebooks?lang=sw' : '/ebooks'}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:text-[#3086BA] hover:underline"
                  >
                    <BookOpen className="h-4 w-4 text-[#ED8D37]" />
                    <span>{lang === 'sw' ? 'Maktaba ya Vitabu' : 'eBooks Gallery'}</span>
                  </Link>
                  <Link
                    href={lang === 'sw' ? '/sermons?lang=sw' : '/sermons'}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#ED2027] hover:underline"
                  >
                    <span>{lang === 'sw' ? 'Mahubiri Zaidi' : 'Full Sermon Library'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Success Online Radio Card */}
            <div
              id="radio"
              className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0B5190] to-[#3086BA] p-6 sm:p-8 text-[#FFFFFF] shadow-lg"
            >
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ED2027]/25 px-3 py-1 text-xs font-bold text-[#FFFFFF]">
                  <span className="h-2 w-2 rounded-full bg-[#F7E31D] animate-pulse" />
                  <span>{lang === 'sw' ? 'MATANGAZO YA MOJA KWA MOJA 24/7' : '24/7 LIVE STREAM'}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F7E31D] text-[#0B5190] shadow-lg">
                    <Radio className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">{radioSettings.stationName}</h3>
                    {radioSettings.tagline && (
                      <p className="text-sm text-[#FFFFFF]/85">{radioSettings.tagline}</p>
                    )}
                  </div>
                </div>

                {settings.mediaBand?.radioCardIntro && (
                  <p className="text-sm leading-relaxed text-[#FFFFFF]/90">
                    {settings.mediaBand.radioCardIntro}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <RadioListenButton
                    variant="gold"
                    label={lang === 'sw' ? 'Anza Kusikiliza Sasa' : 'Listen Live Now'}
                  />
                  <Link
                    href={lang === 'sw' ? '/radio?lang=sw' : '/radio'}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/40 px-4 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition"
                  >
                    <span>{lang === 'sw' ? 'Ukurasa wa Redio' : 'Radio & Apps'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-6 border-t border-[#FFFFFF]/20 pt-4 text-xs text-[#FFFFFF]/80">
                onlineradiobox.com/tz/success · English &amp; Kiswahili Programming
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZONE 5: INTERACTIVE UPCOMING EVENTS SLIDER */}
      <EventsSlider
        lang={lang}
        events={upcomingEvents.map((ev, idx) => ({
          id: ev.id,
          title: ev.title,
          startDate: ev.startDate,
          locationText: ev.locationText,
          imageUrl: getMediaUrl(
            ev.coverImage,
            FALLBACK_BRANCH_IMAGES[idx % FALLBACK_BRANCH_IMAGES.length],
          ),
        }))}
      />

      {/* ZONE 6: NEXT-STEPS FLAGSHIP TILES (Plan Your Visit · Prayer Request · Success Bible Institute) */}
      {nextStepsTiles.length > 0 && (
        <section className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#B8BCC1]/35">
          <div className="container mx-auto">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {settings.nextSteps?.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {settings.nextSteps?.heading}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {nextStepsTiles.map((tile, idx) => (
                <Link
                  key={tile.id || tile.title}
                  href={tile.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#B8BCC1]/60 border-t-4 border-t-[#0B5190] bg-[#FFFFFF] p-7 shadow-xs transition hover:border-t-[#ED8D37] hover:shadow-md"
                >
                  <div>
                    <div className="text-xs font-extrabold tracking-widest text-[#3086BA]">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#0B5190] group-hover:text-[#3086BA] transition">
                      {tile.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0B5190]/80">
                      {tile.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] group-hover:text-[#ED8D37] transition">
                    <span>{tile.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MINISTRIES PHOTO TILES (100% CMS Ministries Collection) */}
      {cmsMinistries.length > 0 && (
        <section id="ministries" className="bg-[#FFFFFF] py-14 sm:py-20">
          <div className="container mx-auto">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                  {lang === 'sw' ? 'Huduma Zetu' : 'Get Involved'}
                </p>
                <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                  {settings.ministriesPage?.heroHeading}
                </h2>
              </div>
              <Link
                href={lang === 'sw' ? '/ministries?lang=sw' : '/ministries'}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] hover:text-[#ED8D37]"
              >
                <span>{lang === 'sw' ? 'Tazama Huduma Zote' : 'Explore All Ministries'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cmsMinistries.map((m, idx) => {
                const imgUrl = getMediaUrl(
                  m.coverImage,
                  FALLBACK_MINISTRY_IMAGES[idx % FALLBACK_MINISTRY_IMAGES.length],
                )
                const baseHref = m.customHref || `/ministries/${m.slug}`
                const href =
                  lang === 'sw' && !baseHref.includes('?') ? `${baseHref}?lang=sw` : baseHref
                return (
                  <Link
                    key={m.id}
                    href={href}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-xs transition hover:border-[#0B5190] hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={imgUrl}
                        alt={m.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="text-lg font-extrabold text-[#0B5190] group-hover:text-[#3086BA] transition">
                          {m.name}
                        </h3>
                        {m.shortSummary && (
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 line-clamp-3">
                            {m.shortSummary}
                          </p>
                        )}
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5190] group-hover:text-[#ED8D37] transition">
                        <span>{lang === 'sw' ? 'Jifunze Zaidi' : 'Learn More'}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* PLAN YOUR VISIT & LOCATION (Dodoma HQ) */}
      <section id="visit" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {settings.visitPage?.heroHeading}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Mahali Petu & Nyakati za Ibada' : 'Our Location & Service Days'}
              </h2>
            </div>
            <Link
              href={lang === 'sw' ? '/visit?lang=sw' : '/visit'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] hover:text-[#ED8D37]"
            >
              <span>{lang === 'sw' ? 'Ramani & Cha Kutarajia' : 'Directions & What to Expect'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            className={
              activeBranches.length === 1
                ? 'grid gap-6'
                : 'grid gap-6 md:grid-cols-2'
            }
          >
            {activeBranches.map((b, idx) => {
              const imgUrl = getMediaUrl(
                b.heroImage,
                FALLBACK_BRANCH_IMAGES[idx % FALLBACK_BRANCH_IMAGES.length],
              )
              const isSingle = activeBranches.length === 1
              return (
                <div
                  key={b.id}
                  className={
                    isSingle
                      ? 'overflow-hidden rounded-3xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm grid lg:grid-cols-12'
                      : 'overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm flex flex-col'
                  }
                >
                  <div
                    className={
                      isSingle
                        ? 'relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-6 w-full overflow-hidden bg-[#0B5190]'
                        : 'relative aspect-[16/9] w-full overflow-hidden bg-[#0B5190]'
                    }
                  >
                    <img
                      src={imgUrl}
                      alt={b.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0B5190]/95 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-wider text-[#F7E31D]">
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
                        : 'p-6 flex-1 flex flex-col justify-between space-y-4'
                    }
                  >
                    <div className="space-y-3">
                      <h3 className={isSingle ? 'text-2xl sm:text-3xl font-extrabold text-[#0B5190]' : 'text-xl font-bold text-[#0B5190]'}>
                        {b.name}
                      </h3>
                      <p className="flex items-start gap-2 text-sm sm:text-base text-[#0B5190]/85">
                        <MapPin className="h-4 w-4 text-[#ED2027] shrink-0 mt-1" />
                        <span>{b.address || b.city}</span>
                      </p>
                      {b.campusPastor && (
                        <p className="text-sm font-semibold text-[#3086BA]">
                          {b.campusPastor}
                        </p>
                      )}
                      {b.phone && (
                        <p className="flex items-center gap-2 text-sm font-bold text-[#0B5190]">
                          <Phone className="h-4 w-4 text-[#ED8D37]" />
                          <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="hover:underline">
                            {b.phone}
                          </a>
                        </p>
                      )}
                      {b.serviceTimes && b.serviceTimes.length > 0 && (
                        <div className="pt-4 border-t border-[#B8BCC1]/45">
                          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#3086BA]">
                            {lang === 'sw' ? 'Ratiba ya Ibada' : 'Service Schedule'}
                          </p>
                          <ul className={isSingle ? 'grid gap-2.5 sm:grid-cols-1 text-sm text-[#0B5190]/90' : 'space-y-1.5 text-xs text-[#0B5190]/85'}>
                            {b.serviceTimes.map((st, sIdx) => (
                              <li
                                key={sIdx}
                                className={
                                  isSingle
                                    ? 'flex items-center gap-2.5 rounded-xl bg-[#B8BCC1]/15 px-3.5 py-2.5'
                                    : 'flex items-center gap-1.5'
                                }
                              >
                                <Clock className="h-4 w-4 text-[#3086BA] shrink-0" />
                                <span className="capitalize font-bold text-[#0B5190]">
                                  {st.day}:
                                </span>
                                <span>{st.label || st.time}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <Link
                        href={lang === 'sw' ? `/visit/${b.slug}?lang=sw` : `/visit/${b.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-5 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                      >
                        <span>{lang === 'sw' ? 'Maelezo & Ramani' : 'Directions & Info'}</span>
                        <ArrowRight className="h-4 w-4 text-[#F7E31D]" />
                      </Link>
                      {b.whatsapp && (
                        <a
                          href={`https://wa.me/${b.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#0B5190]/30 px-5 py-3 text-sm font-bold text-[#0B5190] hover:bg-[#0B5190]/5 transition"
                        >
                          <MessageCircle className="h-4 w-4 text-[#3086BA]" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {plannedBranches.length > 0 && (
            <div className="mt-6 rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
                  {settings.visitPage?.expansionHeading}
                </p>
                <p className="mt-1 text-sm text-[#0B5190]/80">
                  {plannedBranches.map((p) => p.city).join(' · ')}
                </p>
              </div>
              <Link
                href={lang === 'sw' ? '/visit?lang=sw#expansion' : '/visit#expansion'}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5190] hover:text-[#ED8D37] shrink-0"
              >
                <span>{lang === 'sw' ? 'Soma Mpango wa 2027' : 'View 2027 Expansion'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* LIFE & MINISTRY PHOTO HIGHLIGHTS */}
      <section id="highlights" className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#B8BCC1]/35">
        <div className="container mx-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {lang === 'sw' ? 'Maisha ya Kanisa & Ushirika' : 'Inside Success Chapel'}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Picha za Huduma & Uongozi' : 'Life, Worship & Leadership'}
              </h2>
            </div>
            <Link
              href={lang === 'sw' ? '/events/gallery?lang=sw' : '/events/gallery'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] hover:text-[#ED8D37]"
            >
              <span>{lang === 'sw' ? 'Tazama Picha Zote' : 'View Full Gallery'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                src: '/api/media/file/scc-church-garden-golden-hd.jpg',
                titleEn: 'Dodoma HQ Sanctuary & Gardens',
                titleSw: 'Bustani & Jengo la Makao Makuu Dodoma',
                captionEn: 'Peaceful worship grounds at Nzinje Zuzu, Dodoma',
                captionSw: 'Mazingira tulivu ya ibada Nzinje Zuzu, Dodoma',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-pastor-blue-cross-hd.jpg',
                titleEn: 'Prayer & Pastoral Blessing',
                titleSw: 'Maombi & Baraka za Kichungaji',
                captionEn: 'Rev. Dr. Sako Mayrick leading worship and intercession',
                captionSw: 'Rev. Dr. Sako Mayrick akiongoza maombi na ibada',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-leadership-team-stage-hd.jpg',
                titleEn: 'Pastoral & Leadership Team',
                titleSw: 'Timu ya Uongozi & Wachungaji',
                captionEn: 'Serving together at Nzinje Zuzu, Dodoma',
                captionSw: 'Tukitumika pamoja Nzinje Zuzu, Dodoma',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-cpct-bishops-hd.jpg',
                titleEn: 'CPCT National Fellowship',
                titleSw: 'Baraza la Maaskofu la CPCT Taifa',
                captionEn: 'Council of Pentecostal Churches of Tanzania member',
                captionSw: 'Mwanachama wa Baraza la Makanisa ya Kipentekoste Tanzania',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-preaching-cross-pulpit-hd.jpg',
                titleEn: 'Preaching the Living Word',
                titleSw: 'Kuhubiri Neno la Uzima',
                captionEn: 'Bold biblical teaching from the Dodoma sanctuary',
                captionSw: 'Mafundisho thabiti ya Biblia kutoka madhabahuni',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-testimony-mic-service-hd.jpg',
                titleEn: 'Testimonies & Shared Faith',
                titleSw: 'Shuhuda & Imani ya Pamoja',
                captionEn: 'Real stories of God’s faithfulness in our church family',
                captionSw: 'Shuhuda za kweli za uaminifu wa Mungu kanisani',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-certificate-presentation-hd.jpg',
                titleEn: 'Discipleship & Certificates',
                titleSw: 'Uanafunzi & Vyeti vya Huduma',
                captionEn: 'Celebrating growth in baptism and Bible training',
                captionSw: 'Kusherehekea hatua za ubatizo na mafunzo ya Biblia',
                pos: 'object-top',
              },
              {
                src: '/api/media/file/scc-pastors-unity-garden-hd.jpg',
                titleEn: 'Mentorship & Pastoral Unity',
                titleSw: 'Ulezi & Umoja wa Kichungaji',
                captionEn: 'Equipping and encouraging the next generation of leaders',
                captionSw: 'Kuwaandaa na kuwatia moyo viongozi wa kizazi kijacho',
                pos: 'object-top',
              },
            ].map((item) => (
              <div
                key={item.src}
                className="group overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B5190]">
                  <img
                    src={item.src}
                    alt={lang === 'sw' ? item.titleSw : item.titleEn}
                    loading="lazy"
                    className={`h-full w-full object-cover ${item.pos} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0B5190]">
                    {lang === 'sw' ? item.titleSw : item.titleEn}
                  </h3>
                  <p className="text-xs text-[#0B5190]/75 leading-relaxed">
                    {lang === 'sw' ? item.captionSw : item.captionEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONGREGATION, TESTIMONIES & FELLOWSHIP SHOWCASE */}
      <section id="fellowship" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
                {lang === 'sw' ? 'Familia ya Waamini' : 'Our Church Family'}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Ushirika, Mafundisho & Kukua Pamoja' : 'Fellowship, Teaching & Growing Together'}
              </h2>
            </div>
            <Link
              href={lang === 'sw' ? '/?lang=sw#connect' : '/#connect'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5190] hover:text-[#ED8D37]"
            >
              <span>{lang === 'sw' ? 'Shiriki Ushuhuda Wako' : 'Share Your Testimony'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                src: '/api/media/file/scc-congregation-listening-hd.jpg',
                titleEn: 'Grounded in the Word',
                titleSw: 'Wamejengewa Kwenye Neno',
                bodyEn: 'Believers gathering with open Bibles and notebooks to receive practical teaching for everyday life and faith.',
                bodySw: 'Waamini wakikusanyika na Biblia na madaftari kupokea mafundisho ya vitendo kwa maisha ya kila siku.',
              },
              {
                src: '/api/media/file/scc-women-bible-notes-hd.jpg',
                titleEn: 'Intentional Growth & Study',
                titleSw: 'Ukuaji & Kujifunza kwa Bidii',
                bodyEn: 'Men, women, and families taking notes and applying scripture together across Dodoma and online.',
                bodySw: 'Wanaume, wanawake na familia wakiandika na kutumia Maandiko pamoja Dodoma na mtandaoni.',
              },
              {
                src: '/api/media/file/scc-ministers-fellowship-garden-hd.jpg',
                titleEn: 'Warmth & Leadership Fellowship',
                titleSw: 'Upendo & Ushirika wa Viongozi',
                bodyEn: 'A welcoming church home where leaders walk closely alongside every member in prayer and encouragement.',
                bodySw: 'Nyumba yenye upendo ambapo viongozi hutembea karibu na kila mshirika katika maombi na kutia moyo.',
              },
            ].map((card) => (
              <div
                key={card.src}
                className="overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B5190]">
                  <img
                    src={card.src}
                    alt={lang === 'sw' ? card.titleSw : card.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-lg font-extrabold text-[#0B5190]">
                    {lang === 'sw' ? card.titleSw : card.titleEn}
                  </h3>
                  <p className="text-sm text-[#0B5190]/80 leading-relaxed">
                    {lang === 'sw' ? card.bodySw : card.bodyEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MESSAGE-BASED GIVING & BANK TRANSFER BAND (100% CMS ChurchSettings.givingConfig) */}
      <section id="give" className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B5190] to-[#3086BA] p-8 sm:p-12 text-[#FFFFFF] shadow-xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">
                  {settings.givingConfig?.whyWeGiveHeading}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold">
                  {settings.givingConfig?.heroHeading}
                </h2>
                {settings.givingConfig?.heroSubtitle && (
                  <p className="text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
                    {settings.givingConfig.heroSubtitle}
                  </p>
                )}
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={lang === 'sw' ? '/give?lang=sw' : '/give'}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3 text-sm font-extrabold text-[#0B5190] hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
                  >
                    <span>{lang === 'sw' ? 'Nataka Kutoa' : 'I Want to Give'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/40 px-5 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F7E31D]" />
                    <span>{lang === 'sw' ? 'Wasiliana kwa WhatsApp' : 'Message on WhatsApp'}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#FFFFFF]/25 bg-[#0B5190]/55 p-6 backdrop-blur-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F7E31D]">
                  <Landmark className="h-4 w-4" />
                  <span>{lang === 'sw' ? 'Akaunti Rasmi ya Benki' : 'Official Bank Account'}</span>
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5">
                    <dt className="text-[#FFFFFF]/75">Account Name</dt>
                    <dd className="font-bold text-right">{bank?.accountName}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5">
                    <dt className="text-[#FFFFFF]/75">Bank</dt>
                    <dd className="font-semibold text-right">{bank?.bankName}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5">
                    <dt className="text-[#FFFFFF]/75">Account No.</dt>
                    <dd className="font-mono font-extrabold text-[#F7E31D] text-right">
                      {bank?.accountNumber}
                    </dd>
                  </div>
                  {bank?.swiftCode && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#FFFFFF]/75">SWIFT</dt>
                      <dd className="font-mono font-bold text-right">{bank.swiftCode}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTION CARD & PRAYER REQUESTS */}
      <section id="connect" className="bg-[#0B5190] py-14 sm:py-20 text-[#FFFFFF]">
        <div className="container mx-auto grid gap-10 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {settings.connectSection?.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              {settings.connectSection?.heading}
            </h2>
            {settings.connectSection?.description && (
              <p className="text-sm sm:text-base text-[#FFFFFF]/85 leading-relaxed">
                {settings.connectSection.description}
              </p>
            )}
            <a
              href="https://chat.whatsapp.com/Fk94jMuciNd6kVT9hqxaUq?s=sh&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3 text-sm font-extrabold text-[#0B5190] shadow-md hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {lang === 'sw'
                  ? 'Jiunge na Kundi la Maombi (WhatsApp)'
                  : 'Join Our Prayer Group (WhatsApp)'}
              </span>
            </a>
          </div>

          <div className="lg:col-span-3 rounded-2xl border border-[#3086BA]/60 bg-[#3086BA]/20 p-6 sm:p-8 backdrop-blur-sm">
            <ConnectionCardForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  )
}
