import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowRight,
  Clock,
  CreditCard,
  ExternalLink,
  Landmark,
  MapPin,
  Radio,
  Smartphone,
  Youtube,
} from 'lucide-react'

import { ConnectionCardForm } from '@/components/church/ConnectionCardForm'
import { EventsSlider } from '@/components/church/EventsSlider'
import { HeroSlider } from '@/components/church/HeroSlider'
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

const DEFAULT_MINISTRIES = [
  {
    name: 'Adults Ministry',
    swName: 'Huduma ya Watu Wazima',
    summary: 'Biblical discipleship, home fellowships, and purposeful community for every adult.',
    swSummary: 'Uanafunzi wa Kibiblia, ushirika wa nyumbani na jamii yenye kusudi.',
    image: '/images/church/ministry-fellowship.jpg',
  },
  {
    name: 'Youth Ministry',
    swName: 'Huduma ya Vijana',
    summary: 'Empowering the next generation to lead with bold faith, creativity, and excellence.',
    swSummary: 'Kuwajenga vijana kuongoza kwa imani, ubunifu na ubora.',
    image: '/images/church/ministry-youth.jpg',
  },
  {
    name: "Children's Church",
    swName: 'Kanisa la Watoto',
    summary: 'A joyful, safe environment where children discover Jesus through stories and worship.',
    swSummary: 'Mazingira salama na yenye furaha ambapo watoto wanamjua Yesu.',
    image: '/images/church/ministry-children.jpg',
  },
  {
    name: 'Women of Faith',
    swName: 'Huduma ya Wanawake',
    summary: 'Prayer, mentorship, and sisterhood equipping women to thrive in home and marketplace.',
    swSummary: 'Maombi, malezi na umoja wa wanawake katika familia na jamii.',
    image: '/images/church/hero-worship.jpg',
  },
  {
    name: 'Men of Purpose',
    swName: 'Huduma ya Wanaume',
    summary: 'Iron sharpening iron — building godly husbands, fathers, and kingdom leaders.',
    swSummary: 'Kujenga waume, baba na viongozi wanaomcha Mungu.',
    image: '/images/church/campus-dodoma.jpg',
  },
]

const DEFAULT_BRANCH_IMAGES = [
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

  let churchSettings: Record<string, unknown> | null = null
  let latestSermons: Array<{
    id: string | number
    title: string
    youtubeVideoId: string
    thumbnailBanner?: { url?: string | null } | null
    speaker: string
    preachedDate: string
    scriptureReference?: string | null
    summary?: string | null
  }> = []
  let upcomingEvents: Array<{
    id: string | number
    title: string
    startDate: string
    locationText?: string | null
    coverImage?: unknown
  }> = []
  let cmsMinistries: Array<{
    id: string | number
    name: string
    shortSummary?: string | null
    coverImage?: unknown
  }> = []
  let cmsBranches: Array<{
    id: string | number
    name: string
    city: string
    address?: string
    status: string
    heroImage?: unknown
    serviceTimes?: Array<{ day: string; time: string; label?: string | null }> | null
  }> = []

  try {
    const payload = await getPayload({ config: configPromise })

    const [settingsRes, sermonsRes, eventsRes, ministriesRes, branchesRes] = await Promise.all([
      payload.findGlobal({ slug: 'church-settings', locale: lang, depth: 2 }),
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
        sort: 'sortOrder',
        limit: 5,
        depth: 2,
      }),
      payload.find({
        collection: 'church-branches',
        locale: lang,
        limit: 3,
        depth: 2,
      }),
    ])

    churchSettings = settingsRes as unknown as Record<string, unknown>
    latestSermons = sermonsRes.docs as typeof latestSermons
    upcomingEvents = eventsRes.docs as typeof upcomingEvents
    cmsMinistries = ministriesRes.docs as typeof cmsMinistries
    cmsBranches = branchesRes.docs as typeof cmsBranches
  } catch {
    // Graceful fallback
  }

  const settings = churchSettings as
    | {
        churchName?: string
        tagline?: string
        pastorWelcome?: {
          pastorName?: string
          greetingHeading?: string
          greetingSummary?: string
          welcomeVideoUrl?: string
          pastorPhoto?: unknown
        }
        livestream?: {
          youtubeChannelUrl?: string
          isLiveNow?: boolean
          liveStreamUrl?: string
        }
        bankTransferDetails?: {
          bankName?: string
          accountName?: string
          accountNumber?: string
        }
      }
    | null

  const youtubeChannelUrl =
    settings?.livestream?.youtubeChannelUrl || 'https://www.youtube.com/@rev.dr.sakomayrick4464'
  const isLiveNow = Boolean(settings?.livestream?.isLiveNow)
  const welcomeVideoId = extractYouTubeId(settings?.pastorWelcome?.welcomeVideoUrl)
  const pastorPhotoUrl = getMediaUrl(
    settings?.pastorWelcome?.pastorPhoto,
    '/images/church/pastor-welcome.jpg',
  )
  const latestSermon = latestSermons[0]

  return (
    <div className="min-h-screen bg-white text-slate-900">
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
                href={settings?.livestream?.liveStreamUrl || youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-bold text-[#ED2027] hover:bg-[#F7E31D] hover:text-[#0B5190] transition"
              >
                {lang === 'sw' ? 'Tazama Mubashara' : 'Watch Live'}
              </a>
            </div>
          </div>
        )}

        {/* ZONE 2: PHOTOGRAPHIC HERO SLIDER (3 Dodoma Tanzania Slides — ToR 4.1 & B.2) */}
        <HeroSlider
          lang={lang}
          youtubeChannelUrl={youtubeChannelUrl}
          customTagline={settings?.tagline}
        />
      </div>

      {/* ZONE 3: SENIOR PASTOR'S WELCOME (ToR 4.4 & B.2) */}
      <section id="welcome" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
        <div className="container mx-auto grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Ujumbe wa Mchungaji Kiongozi' : "Senior Pastor's Welcome"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B5190] tracking-tight">
              {settings?.pastorWelcome?.greetingHeading ||
                (lang === 'sw'
                  ? 'Karibu katika Familia ya Success Chapel'
                  : 'A Warm Welcome from Rev. Dr. Sako Mayrick')}
            </h2>
            <p className="text-base leading-relaxed text-[#0B5190]/80">
              {settings?.pastorWelcome?.greetingSummary ||
                (lang === 'sw'
                  ? 'Iwe unatutembelea kwa mara ya kwanza hapa Nzinje Zuzu Dodoma, tawi letu la Dar es Salaam, au unajiunga nasi mtandaoni kutoka popote duniani — tuna furaha kubwa kukukaribisha. Hapa ni mahali pa imani, upendo na kukua katika Kristo.'
                  : 'Whether you are visiting us for the first time at Nzinje Zuzu in Dodoma, joining our Dar es Salaam branch, or tuning in from anywhere around the world — we are honoured to welcome you home. Come as you are and experience the transforming power of faith.')}
            </p>
            <div className="pt-2">
              <div className="font-bold text-[#0B5190]">
                {settings?.pastorWelcome?.pastorName || 'Rev. Dr. Sako Mayrick'}
              </div>
              <div className="text-xs font-medium text-[#3086BA]">
                Senior Pastor · Success of Christ Church (Dodoma, Tanzania)
              </div>
            </div>
          </div>

          <div>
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
              <div className="overflow-hidden rounded-2xl shadow-xl border border-[#B8BCC1]/50 bg-[#FFFFFF]">
                <img
                  src={pastorPhotoUrl}
                  alt="Rev. Dr. Sako Mayrick — Senior Pastor, Success Chapel"
                  className="aspect-[4/3] w-full object-cover object-top"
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
                {lang === 'sw' ? 'Tazama na Sikiliza' : 'Watch & Listen'}
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Mahubiri & Success Online Radio' : 'Latest Sermon & Online Radio'}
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
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ED2027]/10 px-3 py-1 text-xs font-bold text-[#ED2027]">
                    <Youtube className="h-3.5 w-3.5" />
                    {lang === 'sw' ? 'Hubiri la Hivi Karibuni' : 'Latest Sermon'}
                  </span>
                  {latestSermon?.scriptureReference && (
                    <span className="text-xs font-semibold text-[#3086BA]">
                      {latestSermon.scriptureReference}
                    </span>
                  )}
                </div>

                <LiteYouTubeEmbed
                  videoId={latestSermon?.youtubeVideoId}
                  fallbackUrl={youtubeChannelUrl}
                  thumbnailUrl={latestSermon?.thumbnailBanner?.url}
                  title={latestSermon?.title || 'Rev. Dr. Sako Mayrick — Latest Teaching'}
                />

                <div>
                  <h3 className="text-xl font-bold text-[#0B5190]">
                    {latestSermon?.title ||
                      'All Things Are Possible by Faith — Rev. Dr. Sako Mayrick'}
                  </h3>
                  <p className="mt-1 text-sm text-[#0B5190]/75">
                    {latestSermon?.summary ||
                      'Watch weekly sermons, Bible teachings, and worship sessions in English and Kiswahili on our official YouTube channel.'}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#B8BCC1]/40 flex items-center justify-between">
                <span className="text-xs font-medium text-[#3086BA]">
                  {latestSermon?.speaker || 'Rev. Dr. Sako Mayrick'}
                </span>
                <a
                  href={youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#ED2027] hover:underline"
                >
                  <span>{lang === 'sw' ? 'Mahubiri Zaidi' : 'More Sermons'}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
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
                  <span>24/7 LIVE STREAM</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F7E31D] text-[#0B5190] shadow-lg">
                    <Radio className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">Success Online Radio</h3>
                    <p className="text-sm text-[#FFFFFF]/85">
                      {lang === 'sw'
                        ? 'Redio ya Injili masaa 24/7 — Success of Christ Ministries'
                        : '24/7 Gospel Internet Radio — Success of Christ Ministries'}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#FFFFFF]/90">
                  {lang === 'sw'
                    ? 'Sikiliza muziki wa injili, mafundisho ya Neno la Mungu, na maombi mubashara popote ulipo duniani.'
                    : 'Stream uplifting gospel music, biblical teachings, and live prayer sessions worldwide.'}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <RadioListenButton
                    variant="gold"
                    label={lang === 'sw' ? 'Anza Kusikiliza Sasa' : 'Listen Live Now'}
                  />
                  <a
                    href="https://onlineradiobox.com/tz/success/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/40 px-4 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition"
                  >
                    <span>OnlineRadioBox</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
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
            DEFAULT_BRANCH_IMAGES[idx % DEFAULT_BRANCH_IMAGES.length],
          ),
        }))}
      />

      {/* MINISTRIES PHOTO TILES (Cornerstone Houston Pattern) */}
      <section id="ministries" className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Huduma Zetu' : 'Get Involved'}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Huduma kwa Kila Kizazi' : 'Ministries for the Whole Family'}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {(cmsMinistries.length > 0 ? cmsMinistries : DEFAULT_MINISTRIES).map((m, idx) => {
              const title = 'swName' in m ? (lang === 'sw' ? m.swName : m.name) : m.name
              const summary =
                'swSummary' in m
                  ? lang === 'sw'
                    ? m.swSummary
                    : m.summary
                  : m.shortSummary || ''
              const fallbackImg = DEFAULT_MINISTRIES[idx % DEFAULT_MINISTRIES.length].image
              const imgUrl =
                'coverImage' in m
                  ? getMediaUrl(m.coverImage, fallbackImg)
                  : 'image' in m
                    ? m.image
                    : fallbackImg

              return (
                <div
                  key={'id' in m ? m.id : m.name}
                  className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0B5190] p-5 text-[#FFFFFF] shadow-md"
                >
                  <img
                    src={imgUrl}
                    alt={title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B5190] via-[#0B5190]/55 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-[#FFFFFF]">{title}</h3>
                    {summary && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FFFFFF]/85 line-clamp-3">
                        {summary}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PLAN YOUR VISIT & CAMPUSES (Dodoma HQ + Dar es Salaam + 2027 Expansion) */}
      <section id="visit" className="bg-[#B8BCC1]/15 py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Matawi Yetu & Nyakati za Ibada' : 'Our Campuses & Service Times'}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {cmsBranches.map((b, idx) => {
              const imgUrl = getMediaUrl(
                b.heroImage,
                DEFAULT_BRANCH_IMAGES[idx % DEFAULT_BRANCH_IMAGES.length],
              )
              return (
                <div
                  key={b.id}
                  className="overflow-hidden rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] shadow-sm"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B5190]">
                    <img
                      src={imgUrl}
                      alt={b.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0B5190]/95 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-wider text-[#F7E31D]">
                      {b.status}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#0B5190]">{b.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-[#0B5190]/80">
                      <MapPin className="h-4 w-4 text-[#ED2027] shrink-0" />
                      <span>{b.address || b.city}</span>
                    </p>
                    {b.serviceTimes && b.serviceTimes.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#B8BCC1]/40 pt-3 text-xs text-[#0B5190]/80">
                        {b.serviceTimes.map((st, sIdx) => (
                          <li key={sIdx} className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#3086BA] shrink-0" />
                            <span className="capitalize font-semibold text-[#0B5190]">{st.day}:</span>
                            <span>{st.time}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ONLINE GIVING (Tanzania Mobile Money + Cards + Bank Transfer) */}
      <section id="give" className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="container mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B5190] to-[#3086BA] p-8 sm:p-12 text-[#FFFFFF] shadow-xl">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                  {lang === 'sw' ? 'Utoaji na Sadaka Mtandaoni' : 'Online Giving'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold">
                  {lang === 'sw'
                    ? 'Shiriki Nasi Kueneza Injili'
                    : 'Partner With Us in Spreading the Gospel'}
                </h2>
                <p className="text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
                  {lang === 'sw'
                    ? 'Toa zaka, sadaka au mchango wa ujenzi kwa urahisi na usalama kupitia simu ya mkononi (M-Pesa, Mixx by Yas, Airtel Money), kadi ya benki, au uhamisho wa benki.'
                    : 'Give your tithe, offering, or missions gift securely via Tanzanian mobile money, Visa/Mastercard, or direct bank transfer — one-time or recurring.'}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 p-4">
                  <Smartphone className="mb-2 h-6 w-6 text-[#F7E31D]" />
                  <div className="font-bold text-sm">Mobile Money</div>
                  <p className="mt-1 text-xs text-[#FFFFFF]/85">
                    M-Pesa · Mixx by Yas · Airtel Money
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 p-4">
                  <CreditCard className="mb-2 h-6 w-6 text-[#F7E31D]" />
                  <div className="font-bold text-sm">Card Payments</div>
                  <p className="mt-1 text-xs text-[#FFFFFF]/85">
                    Visa &amp; Mastercard (One-time / Monthly)
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 p-4">
                  <Landmark className="mb-2 h-6 w-6 text-[#F7E31D]" />
                  <div className="font-bold text-sm">Bank Transfer</div>
                  <p className="mt-1 text-xs text-[#FFFFFF]/85">
                    {settings?.bankTransferDetails?.bankName
                      ? `${settings.bankTransferDetails.bankName} — ${settings.bankTransferDetails.accountNumber || ''}`
                      : 'Success of Christ Church'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZONE 6: CONNECTION CARD & PRAYER REQUESTS */}
      <section id="connect" className="bg-[#0B5190] py-14 sm:py-20 text-[#FFFFFF]">
        <div className="container mx-auto grid gap-10 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Kadi ya Mawasiliano & Maombi' : 'Connection Card & Prayer'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              {lang === 'sw' ? 'Tungependa Kukusalimia' : "We'd Love to Say Hi"}
            </h2>
            <p className="text-sm sm:text-base text-[#FFFFFF]/85 leading-relaxed">
              {lang === 'sw'
                ? 'Una ombi la maombi, ushuhuda, au unapanga kututembelea Jumapili hii? Jaza fomu hii na ujumbe wako utaenda moja kwa moja kwenye mfumo salama wa kanisa.'
                : 'Have a prayer request, planning your first visit, or want to connect with a ministry? Send us a note — submissions are saved directly in our secure church CMS.'}
            </p>
          </div>

          <div className="lg:col-span-3 rounded-2xl border border-[#3086BA]/60 bg-[#3086BA]/20 p-6 sm:p-8 backdrop-blur-sm">
            <ConnectionCardForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  )
}
