import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  MapPin,
  ShieldCheck,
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

  const coreValues = settings.coreValues || []
  const pillars = settings.pillarsOfFaith || []
  const statementArticles = settings.statementOfFaith || []
  const objectives = settings.ministryObjectives || []
  const pastorPhotoUrl = getMediaUrl(
    settings.pastorWelcome?.pastorPhoto,
    '/images/church/welcome-photo.jpg',
  )
  const welcomeParagraphs = (settings.pastorWelcome?.fullWelcomeStatement || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
  const founderParagraphs = (settings.foundersStoryBody || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-16 text-[#FFFFFF]">
        <img
          src="/images/church/campus-dodoma.jpg"
          alt={settings.churchName || 'Success Chapel Headquarters Dodoma'}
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

      {/* Full Verbatim Senior Pastor's Welcome Statement + Uncut 937x1226 Portrait (§5.1 & §5.2) */}
      {welcomeParagraphs.length > 0 && (
        <section id="welcome" className="bg-[#B8BCC1]/15 py-14 sm:py-20 border-b border-[#B8BCC1]/40">
          <div className="container mx-auto grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] shadow-lg">
                <img
                  src={pastorPhotoUrl}
                  alt={`${settings.pastorWelcome?.pastorName || 'Rev. Dr. Sako Mayrick'} — ${settings.pastorWelcome?.pastorTitle || ''}`}
                  width={937}
                  height={1226}
                  className="w-full h-auto block"
                />
                <div className="p-4 border-t border-[#B8BCC1]/40 bg-[#FFFFFF] space-y-3">
                  <div>
                    <div className="text-base font-extrabold text-[#0B5190]">
                      {settings.pastorWelcome?.pastorName}
                    </div>
                    <div className="text-xs font-semibold text-[#3086BA] mt-0.5">
                      {settings.pastorWelcome?.pastorTitle}
                    </div>
                  </div>
                  <a
                    href={
                      (settings.sermonsPage as { amazonBooksUrl?: string | null } | undefined)
                        ?.amazonBooksUrl ||
                      'https://www.amazon.com/s?k=Sako+Mayrick&i=stripbooks-intl-ship&crid=7UON78VAPRH3&sprefix=sako+mayrick%2Cstripbooks-intl-ship%2C699&ref=nb_sb_noss_1'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
                  >
                    <BookOpen className="h-4 w-4 text-[#F7E31D]" />
                    <span>
                      {lang === 'sw' ? 'Vitabu Kwenye Amazon' : 'Books on Amazon'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 rounded-3xl border border-[#B8BCC1]/50 bg-[#FFFFFF] p-7 sm:p-10 shadow-xs space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {lang === 'sw' ? 'Ujumbe Rasmi wa Makaribisho' : "Senior Pastor's Welcome Statement"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190] tracking-tight">
                {settings.pastorWelcome?.greetingHeading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {welcomeParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-[#B8BCC1]/45 space-y-1">
                {settings.pastorWelcome?.signOffLine && (
                  <p className="text-sm italic text-[#0B5190]/80">
                    {settings.pastorWelcome.signOffLine}
                  </p>
                )}
                <p className="text-lg font-extrabold text-[#0B5190]">
                  {settings.pastorWelcome?.pastorName}
                </p>
                <p className="text-xs font-semibold text-[#3086BA]">
                  {settings.pastorWelcome?.pastorTitle}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Our Story (§6.1) + Vision (§6.2) & Mission (§6.3) */}
      <section className="container mx-auto mt-14 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            {lang === 'sw' ? 'Historia Yetu' : 'Our Story'}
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
              <div className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">01</div>
              <h3 className="mt-2 text-lg font-bold">
                {lang === 'sw' ? 'Maono Yetu (Vision)' : 'Our Vision'}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/90">
                {settings.visionText}
              </p>
            </div>
          )}

          {settings.missionText && (
            <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">02</div>
              <h3 className="mt-2 text-lg font-bold text-[#0B5190]">
                {lang === 'sw' ? 'Dhamira Yetu (Mission)' : 'Our Mission'}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0B5190]/80">
                {settings.missionText}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Founder's Story Statement (§5.4) */}
      {founderParagraphs.length > 0 && (
        <section className="container mx-auto mt-14">
          <div className="rounded-3xl border-l-4 border-l-[#ED8D37] border border-[#B8BCC1]/50 bg-[#B8BCC1]/10 p-7 sm:p-10 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {settings.foundersStoryHeading}
            </p>
            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
              {founderParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            {settings.foundersStoryAttribution && (
              <p className="pt-2 text-xs font-bold text-[#0B5190]">
                — {settings.foundersStoryAttribution}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Core Values (§6.4) */}
      {coreValues.length > 0 && (
        <section className="container mx-auto mt-16">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Maadili Yetu' : 'What Shapes Us'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Maadili Makuu' : 'Core Values'}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val, idx) => (
              <div
                key={val.id || val.title}
                className="rounded-2xl border border-[#B8BCC1]/55 border-t-4 border-t-[#3086BA] bg-[#FFFFFF] p-6 shadow-xs"
              >
                <div className="text-xs font-extrabold tracking-widest text-[#ED8D37]">
                  0{idx + 1}
                </div>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#0B5190]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 font-medium">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Statement of Faith (§6.5) */}
      {statementArticles.length > 0 && (
        <section className="mt-16 bg-[#B8BCC1]/15 py-14">
          <div className="container mx-auto">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {lang === 'sw' ? 'Tunachoamini' : 'What We Believe'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
                {lang === 'sw' ? 'Tamko la Imani' : 'Statement of Faith'}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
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
          </div>
        </section>
      )}

      {/* 12 Pillars of Faith */}
      {pillars.length > 0 && (
        <section className="container mx-auto mt-16">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {lang === 'sw' ? 'Misingi ya Kiroho' : 'Scriptural Foundations'}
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
        </section>
      )}

      {/* Leadership, Senior Pastor Bio (§5.3) & Governance (§6.6) */}
      <section className="container mx-auto mt-16 space-y-8">
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#B8BCC1]/60 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {settings.governanceHeading || (lang === 'sw' ? 'Uongozi na Utawala' : 'Leadership & Governance')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {settings.pastorWelcome?.pastorName}
            </h2>
            <p className="text-sm font-semibold text-[#3086BA]">
              {settings.pastorWelcome?.pastorTitle}
            </p>
            {settings.pastorWelcome?.pastorBio && (
              <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {settings.pastorWelcome.pastorBio}
              </p>
            )}
            {settings.governanceBody && (
              <p className="text-sm sm:text-base leading-relaxed text-[#0B5190]/80 pt-2 border-t border-[#B8BCC1]/40">
                {settings.governanceBody}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={lang === 'sw' ? '/sermons?lang=sw' : '/sermons'}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B5190] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition"
            >
              <Users className="h-4 w-4 text-[#F7E31D]" />
              <span>{lang === 'sw' ? 'Tazama Mahubiri' : 'Watch Sermons'}</span>
            </Link>
            <Link
              href={lang === 'sw' ? '/visit?lang=sw' : '/visit'}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0B5190]/35 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B5190] hover:bg-[#0B5190]/5 transition"
            >
              <MapPin className="h-4 w-4 text-[#ED2027]" />
              <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
            </Link>
          </div>
        </div>

        {/* Legal Status & Aims */}
        {(settings.legalStatusSummary || objectives.length > 0) && (
          <div className="rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3086BA]">
              {lang === 'sw' ? 'Usajili wa Kisheria' : 'Legal Status & Ministry Aims'}
            </p>
            {settings.legalStatusSummary && (
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#0B5190]/85">
                {settings.legalStatusSummary}
              </p>
            )}
            {objectives.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        )}
      </section>
    </div>
  )
}
