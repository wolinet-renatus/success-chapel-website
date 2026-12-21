import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, ArrowRight, Landmark, MessageCircle } from 'lucide-react'

import { GivingForm } from '@/components/church/GivingForm'

export const dynamic = 'force-dynamic'

export default async function GivePage({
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
  })

  const config = settings.givingConfig
  const bank = settings.bankTransferDetails
  const waysToGive = config?.waysToGive || []
  const projects = settings.givingProjects || []
  const givingMode = config?.givingMode === 'gateway_enabled' ? 'gateway_enabled' : 'message_based'
  const whatsappUrl =
    settings.socialLinks?.whatsapp ||
    (settings.primaryContact?.whatsappNumber
      ? `https://wa.me/${settings.primaryContact.whatsappNumber.replace(/\D/g, '')}`
      : 'https://wa.me/255758531973')

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      {/* Hero */}
      <section className="bg-[#0B5190] py-16 text-[#FFFFFF]">
        <div className="container mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {config?.heroHeading || (lang === 'sw' ? 'Utoaji na Ushirika' : 'Give & Partner')}
          </h1>
          {config?.heroSubtitle && (
            <p className="max-w-2xl text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
              {config.heroSubtitle}
            </p>
          )}
        </div>
      </section>

      {/* Ways to Give (3-Column Editorial Strip — §9) */}
      {waysToGive.length > 0 && (
        <section className="container mx-auto mt-10">
          <div className="grid gap-5 md:grid-cols-3">
            {waysToGive.map((way, idx) => (
              <div
                key={way.id || way.methodKey}
                className="rounded-2xl border border-[#B8BCC1]/60 border-t-4 border-t-[#0B5190] bg-[#FFFFFF] p-6 shadow-xs space-y-2"
              >
                <div className="text-xs font-extrabold tracking-widest text-[#ED8D37]">
                  0{idx + 1}
                </div>
                <h2 className="text-lg font-extrabold text-[#0B5190]">{way.title}</h2>
                <p className="text-sm leading-relaxed text-[#0B5190]/80">{way.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Grid: "I Want to Give" Message Form + Official CRDB Bank Details */}
      <section className="container mx-auto mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-8 shadow-md">
          <GivingForm
            lang={lang}
            mode={givingMode}
            whatsappUrl={whatsappUrl}
            ownershipNote={config?.ownershipNote}
          />
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Official Bank Account Card (Exact Account Name per §9) */}
          <div className="rounded-2xl border-2 border-[#0B5190] bg-[#FFFFFF] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0B5190] font-extrabold">
              <Landmark className="h-5 w-5 text-[#ED8D37]" />
              <h2>{lang === 'sw' ? 'Akaunti Rasmi ya Benki' : 'Bank Transfer / Deposit'}</h2>
            </div>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Account Name</dt>
                <dd className="font-extrabold text-[#0B5190] text-right">{bank?.accountName}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Bank</dt>
                <dd className="font-semibold text-[#0B5190] text-right">{bank?.bankName}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Account Number</dt>
                <dd className="font-mono text-base font-extrabold text-[#0B5190] text-right">
                  {bank?.accountNumber}
                </dd>
              </div>
              {bank?.swiftCode && (
                <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                  <dt className="text-[#0B5190]/70">SWIFT (International)</dt>
                  <dd className="font-mono font-bold text-[#0B5190] text-right">{bank.swiftCode}</dd>
                </div>
              )}
              {bank?.branchName && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#0B5190]/70">Branch</dt>
                  <dd className="font-semibold text-[#0B5190] text-right">{bank.branchName}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Why We Give (§9) */}
          {config?.whyWeGiveBody && (
            <div className="rounded-2xl bg-[#0B5190] p-6 text-[#FFFFFF] space-y-2">
              <h3 className="text-base font-extrabold text-[#F7E31D]">{config.whyWeGiveHeading}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/90">
                {config.whyWeGiveBody}
              </p>
            </div>
          )}

          {/* Phase-2 Reserved Slot Note */}
          {givingMode === 'message_based' && config?.phaseTwoNote && (
            <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#B8BCC1]/10 p-5 text-xs leading-relaxed text-[#0B5190]/80">
              {config.phaseTwoNote}
            </div>
          )}
        </div>
      </section>

      {/* Support the Training of a Pastor — Success Bible Institute (§10.6) */}
      {config?.pastorTrainingBody && (
        <section id="pastor-training" className="container mx-auto mt-14">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B5190] to-[#3086BA] p-7 sm:p-10 text-[#FFFFFF] shadow-lg grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F7E31D]">
                Success Bible Institute
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {config.pastorTrainingHeading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#FFFFFF]/90">
                {config.pastorTrainingBody}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F7E31D] px-5 py-3 text-sm font-extrabold text-[#0B5190] hover:bg-[#ED8D37] hover:text-[#FFFFFF] transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'sw' ? 'Wasiliana Kuhusu SBI' : 'Partner via WhatsApp'}</span>
              </a>
              <Link
                href={lang === 'sw' ? '/bible-school?lang=sw' : '/bible-school'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFFFFF]/40 px-4 py-3 text-sm font-bold text-[#FFFFFF] hover:bg-[#FFFFFF]/15 transition"
              >
                <span>{lang === 'sw' ? 'Kuhusu SBI' : 'About SBI'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Active Ministry Projects (CMS ChurchSettings.givingProjects) */}
      {projects.length > 0 && (
        <section className="container mx-auto mt-14 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
              {lang === 'sw' ? 'Maono na Miradi' : 'Kingdom Partnerships'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B5190]">
              {lang === 'sw' ? 'Miradi ya Huduma' : 'Ministry Projects'}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, idx) => (
              <div
                key={project.id || project.title}
                className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-xs space-y-2"
              >
                <div className="text-xs font-extrabold tracking-widest text-[#3086BA]">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-extrabold text-[#0B5190]">{project.title}</h3>
                <p className="text-sm leading-relaxed text-[#0B5190]/80">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
