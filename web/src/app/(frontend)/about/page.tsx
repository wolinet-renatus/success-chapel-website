import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Heart,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string | null }).url
    if (url) return url
  }
  return fallback
}

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const settings = await payload.findGlobal({
    slug: 'church-settings',
    locale: lang,
    depth: 2,
  })

  const pillars = settings.pillarsOfFaith || []
  const statementArticles = settings.statementOfFaith || []
  const objectives = settings.ministryObjectives || []
  const pastorPhotoUrl = getMediaUrl(
    settings.pastorWelcome?.pastorPhoto,
    '/images/church/pastor-welcome.jpg',
  )

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-16 text-[#FFFFFF]">
        <img
          src="/images/church/campus-dodoma.jpg"
          alt={settings.churchName || 'Success Chapel Headquarters Dodoma'}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B5190]/95 via-[#0B5190]/85 to-[#3086BA]/60" />

        <div className="container relative mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Kuhusu Success Chapel' : 'About Success Chapel'}
          </h1>
          {settings.tagline && (
            <p className="text-base sm:text-lg font-semibold text-[#F7E31D]">{settings.tagline}</p>
          )}
          {settings.registrationInfo && (
            <p className="max-w-2xl text-sm text-[#FFFFFF]/90">{settings.registrationInfo}</p>
          )}
        </div>
      </section>

      {/* Our Story + Vision & Mission */}
      <section className="container mx-auto mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Historia na Utawala' : 'Our Story & Governance'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
            {settings.churchName}
          </h2>
          {settings.aboutStory && (
            <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/85 whitespace-pre-line">
              {settings.aboutStory}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {settings.visionText && (
            <div className="rounded-2xl bg-[#0B5190] p-6 text-[#FFFFFF] shadow-md">
              <Heart className="mb-3 h-7 w-7 text-[#F7E31D]" />
              <h3 className="text-lg font-bold">
                {lang === 'sw' ? 'Maono Yetu (Vision)' : 'Our Vision'}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/90">
                {settings.visionText}
              </p>
            </div>
          )}

          {settings.missionText && (
            <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-sm">
              <Compass className="mb-3 h-7 w-7 text-[#ED8D37]" />
              <h3 className="text-lg font-bold text-[#0B5190]">
                {lang === 'sw' ? 'Dhamira Yetu (Mission)' : 'Our Mission'}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0B5190]/80">
                {settings.missionText}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 12 Pillars of Faith (Rescued from successchapel.or.tz) */}
      {pillars.length > 0 && (
        <section className="mt-16 bg-[#B8BCC1]/15 py-14">
          <div className="container mx-auto">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
                {lang === 'sw' ? 'Misingi ya Kiroho' : 'Spiritual Foundations'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Nguzo 12 za Imani' : '12 Pillars of Faith'}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.id || pillar.title}
                  className="rounded-2xl border border-[#B8BCC1]/50 bg-[#FFFFFF] p-5 shadow-xs"
                >
                  <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B5190]/10 text-xs font-extrabold text-[#0B5190]">
                    {index + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#0B5190]">{pillar.title}</h3>
                  {pillar.scripture && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#3086BA]">
                      <BookOpen className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                      <span>{pillar.scripture}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Statement of Faith (CMS ChurchSettings) */}
      {statementArticles.length > 0 && (
        <section className="container mx-auto mt-16">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Tunachoamini' : 'What We Believe'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Tamko la Imani' : 'Statement of Faith'}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {statementArticles.map((article) => (
              <div
                key={article.id || article.heading}
                className="rounded-2xl border border-[#B8BCC1]/55 bg-[#FFFFFF] p-6 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#3086BA] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-[#0B5190]">{article.heading}</h3>
                    <p className="mt-1.5 text-sm text-[#0B5190]/80 leading-relaxed">
                      {article.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Legal Status & Ministry Objectives (Rescued from /legal-status/) */}
      {(settings.legalStatusSummary || objectives.length > 0) && (
        <section className="container mx-auto mt-16">
          <div className="rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              <Scale className="h-4 w-4 text-[#ED8D37]" />
              <span>{lang === 'sw' ? 'Hali ya Kisheria na Malengo' : 'Legal Status & Ministry Aims'}</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw'
                ? 'Usajili wa Kisheria na Malengo ya Huduma'
                : 'Legal Registration & Aims of the Ministry'}
            </h2>
            {settings.legalStatusSummary && (
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {settings.legalStatusSummary}
              </p>
            )}

            {objectives.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {objectives.map((obj, idx) => (
                  <div
                    key={obj.id || idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#0B5190]/5 p-4 text-sm text-[#0B5190]"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#0B5190] shrink-0 mt-0.5" />
                    <span className="leading-snug">{obj.objective}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Senior Leadership (CMS ChurchSettings) */}
      <section className="container mx-auto mt-16">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#B8BCC1]/60 p-6 sm:p-10 shadow-sm grid gap-8 lg:grid-cols-3 lg:items-center">
          <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/40">
            <img
              src={pastorPhotoUrl}
              alt={settings.pastorWelcome?.pastorName || 'Rev. Dr. Sako Mayrick'}
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-2 space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'sw' ? 'Uongozi wa Kanisa' : 'Church Leadership'}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {settings.pastorWelcome?.pastorName || 'Rev. Dr. Sako Mayrick'}
            </h2>
            <p className="text-sm font-semibold text-[#3086BA]">
              {lang === 'sw'
                ? `Mchungaji Kiongozi · ${settings.churchName}`
                : `Senior Pastor · ${settings.churchName}`}
            </p>
            {settings.pastorWelcome?.greetingSummary && (
              <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {settings.pastorWelcome.greetingSummary}
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={lang === 'sw' ? '/sermons?lang=sw' : '/sermons'}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
              >
                <Users className="h-4 w-4 text-[#F7E31D]" />
                <span>{lang === 'sw' ? 'Tazama Mahubiri' : 'Watch Sermons'}</span>
              </Link>
              <Link
                href={lang === 'sw' ? '/?lang=sw#visit' : '/#visit'}
                className="inline-flex items-center gap-2 rounded-xl border border-[#0B5190]/35 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#0B5190]/5 transition"
              >
                <MapPin className="h-4 w-4 text-[#ED2027]" />
                <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
