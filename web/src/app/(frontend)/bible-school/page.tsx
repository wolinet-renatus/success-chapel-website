import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function BibleSchoolPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  const payload = await getPayload({ config: configPromise })
  const [sbi, settings] = await Promise.all([
    payload.findGlobal({ slug: 'bible-institute', locale: lang, depth: 2 }),
    payload.findGlobal({ slug: 'church-settings', locale: lang, depth: 1 }),
  ])

  const programmes = sbi.programmes || []
  const studyModes = sbi.studyModes || []
  const steps = sbi.applicationSteps || []
  const docs = sbi.documents || []
  const whatsappUrl = sbi.registrarWhatsappUrl || settings.socialLinks?.whatsapp || 'https://wa.me/255758531973'

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0B5190] py-16 sm:py-20 text-[#FFFFFF]">
        <img
          src="/images/church/hero-prayer.jpg"
          alt={sbi.instituteName || 'Success Bible Institute Graduation Class'}
          className="absolute inset-0 h-full w-full object-cover object-[center_25%] opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B5190]/95 via-[#0B5190]/88 to-[#3086BA]/65" />

        <div className="container relative mx-auto space-y-5">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>

          <p className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">
            {sbi.heroEyebrow}
          </p>

          <h1 className="max-w-3xl text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {sbi.heroHeading || sbi.instituteName}
          </h1>

          {sbi.introText && (
            <p className="max-w-3xl text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
              {sbi.introText}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3 text-sm font-extrabold text-[#0B5190] hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <span>{lang === 'sw' ? 'Jinsi ya Kuomba Kujiunga' : 'How to Apply'}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#FFFFFF]/40 px-5 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition"
            >
              <MessageCircle className="h-4 w-4 text-[#F7E31D]" />
              <span>{lang === 'sw' ? 'Wasiliana na Msajili' : 'Contact the Registrar'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Academic Programmes (§10.1) */}
      {programmes.length > 0 && (
        <section id="programmes" className="container mx-auto mt-14 space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Mitaala ya Masomo' : 'Academic Curriculum'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Programu za Masomo' : 'Programmes Offered'}
            </h2>
          </div>

          <div className="space-y-8">
            {programmes.map((prog) => (
              <div
                key={prog.id || prog.programmeCode}
                className="rounded-3xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-9 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#B8BCC1]/45 pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-[#0B5190] px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#F7E31D]">
                        {prog.programmeCode}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#ED8D37]">
                        {prog.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#0B5190]">{prog.title}</h3>
                  </div>
                </div>

                {prog.targetAudience && (
                  <p className="text-sm sm:text-base text-[#0B5190]/85 leading-relaxed">
                    {prog.targetAudience}
                  </p>
                )}

                <div className="space-y-6">
                  {(prog.curriculumGroups || []).map((group) => (
                    <div key={group.id || group.groupTitle} className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#3086BA]">
                        {group.groupTitle}
                      </h4>
                      <div className="grid gap-3 md:grid-cols-2">
                        {(group.courses || []).map((course) => (
                          <div
                            key={course.id || course.code}
                            className="rounded-xl border border-[#B8BCC1]/45 bg-[#B8BCC1]/10 p-4"
                          >
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-xs font-extrabold text-[#ED8D37] shrink-0">
                                {course.code}
                              </span>
                              <span className="text-sm font-bold text-[#0B5190]">
                                {course.title}
                              </span>
                            </div>
                            {course.summary && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#0B5190]/80">
                                {course.summary}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {sbi.assessmentBody && (
            <div className="rounded-2xl border border-[#B8BCC1]/60 border-l-4 border-l-[#3086BA] bg-[#FFFFFF] p-6">
              <h3 className="text-base font-extrabold text-[#0B5190]">{sbi.assessmentHeading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0B5190]/80">{sbi.assessmentBody}</p>
            </div>
          )}
        </section>
      )}

      {/* Two Ways to Study (§10.2) */}
      {studyModes.length > 0 && (
        <section className="mt-16 bg-[#B8BCC1]/15 py-14">
          <div className="container mx-auto space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
                {lang === 'sw' ? 'Mfumo wa Masomo' : 'Flexible Delivery'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
                {sbi.modesHeading}
              </h2>
              {sbi.modesIntro && (
                <p className="mt-2 text-sm text-[#0B5190]/80 leading-relaxed">{sbi.modesIntro}</p>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {studyModes.map((mode, idx) => (
                <div
                  key={mode.id || mode.modeKey}
                  className="rounded-2xl border border-[#B8BCC1]/55 border-t-4 border-t-[#0B5190] bg-[#FFFFFF] p-7 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-widest text-[#3086BA]">
                      0{idx + 1}
                    </span>
                    {mode.tag && (
                      <span className="rounded-full bg-[#0B5190]/10 px-3 py-1 text-xs font-bold text-[#0B5190]">
                        {mode.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B5190]">{mode.title}</h3>
                  <p className="text-sm leading-relaxed text-[#0B5190]/85">{mode.description}</p>
                </div>
              ))}
            </div>

            {sbi.cohortNote && (
              <p className="text-xs sm:text-sm text-[#0B5190]/75 leading-relaxed max-w-3xl">
                {sbi.cohortNote}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Tuition-Free Policy (§10.3) & Doctrinal Statement (§10.4) */}
      <section className="container mx-auto mt-16 grid gap-6 md:grid-cols-2">
        {sbi.tuitionBody && (
          <div className="rounded-2xl bg-[#0B5190] p-7 sm:p-8 text-[#FFFFFF] shadow-md space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">
              {lang === 'sw' ? 'Sera ya Ada' : 'Faith-Based Model'}
            </p>
            <h2 className="text-2xl font-extrabold">{sbi.tuitionHeading}</h2>
            <p className="text-sm leading-relaxed text-[#FFFFFF]/90">{sbi.tuitionBody}</p>
          </div>
        )}

        {sbi.doctrinalBody && (
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-7 sm:p-8 shadow-sm space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Msingi wa Imani' : 'Evangelical Alignment'}
            </p>
            <h2 className="text-2xl font-extrabold text-[#0B5190]">{sbi.doctrinalHeading}</h2>
            <p className="text-sm leading-relaxed text-[#0B5190]/85">{sbi.doctrinalBody}</p>
          </div>
        )}
      </section>

      {/* How to Apply (§10.5) & Official Documents */}
      <section id="apply" className="container mx-auto mt-16 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Hatua za Kujiunga' : 'Admissions Pathway'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {sbi.applyHeading}
            </h2>
          </div>

          <ol className="space-y-4">
            {steps.map((step, idx) => (
              <li
                key={step.id || step.title}
                className="flex gap-4 rounded-2xl border border-[#B8BCC1]/55 bg-[#FFFFFF] p-5 shadow-xs"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B5190] text-xs font-extrabold text-[#F7E31D]">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0B5190]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#0B5190]/80">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Documents & Registrar Contact */}
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-7 shadow-sm space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B5190]">{sbi.documentsHeading}</h3>
            {sbi.documentsNote && (
              <p className="text-xs sm:text-sm leading-relaxed text-[#0B5190]/80">
                {sbi.documentsNote}
              </p>
            )}

            <div className="space-y-3">
              {docs.map((doc) => {
                const fileUrl =
                  doc.file && typeof doc.file === 'object' && 'url' in doc.file
                    ? (doc.file as { url?: string | null }).url
                    : null
                return (
                  <div
                    key={doc.id || doc.title}
                    className="rounded-xl border border-[#B8BCC1]/50 bg-[#B8BCC1]/10 p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0B5190]">{doc.title}</div>
                      {doc.language && (
                        <div className="text-xs font-semibold text-[#3086BA]">{doc.language}</div>
                      )}
                    </div>
                    {fileUrl ? (
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B5190] px-3 py-2 text-xs font-bold text-[#FFFFFF] hover:bg-[#3086BA] transition shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>PDF</span>
                      </a>
                    ) : (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B5190]/35 px-3 py-2 text-xs font-bold text-[#0B5190] hover:bg-[#0B5190] hover:text-[#FFFFFF] transition shrink-0"
                      >
                        <span>{lang === 'sw' ? 'Omba Fomu' : 'Request'}</span>
                      </a>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="pt-4 border-t border-[#B8BCC1]/45 space-y-2 text-xs text-[#0B5190]/85">
              {sbi.studyCentreLocation && (
                <p className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#ED2027] shrink-0 mt-0.5" />
                  <span>{sbi.studyCentreLocation}</span>
                </p>
              )}
              {sbi.registrarPhone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#ED8D37] shrink-0" />
                  <a
                    href={`tel:${sbi.registrarPhone.replace(/\s+/g, '')}`}
                    className="font-bold hover:underline"
                  >
                    {sbi.registrarPhone}
                  </a>
                </p>
              )}
              {sbi.registrarEmail && (
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#3086BA] shrink-0" />
                  <a href={`mailto:${sbi.registrarEmail}`} className="font-semibold hover:underline">
                    {sbi.registrarEmail}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Partner Callout (§10.6 — Support the Training of a Pastor) */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0B5190] to-[#3086BA] p-6 text-[#FFFFFF] shadow-md space-y-3">
            <h3 className="text-lg font-extrabold text-[#F7E31D]">
              {settings.givingConfig?.pastorTrainingHeading}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/90">
              {settings.givingConfig?.pastorTrainingBody}
            </p>
            <Link
              href={lang === 'sw' ? '/give?lang=sw#pastor-training' : '/give#pastor-training'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7E31D] px-4 py-2.5 text-xs font-extrabold text-[#0B5190] hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
            >
              <span>{lang === 'sw' ? 'Shiriki Kusaidia Mafunzo' : 'Partner With SBI'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
