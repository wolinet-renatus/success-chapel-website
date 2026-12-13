import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, HeartHandshake, Landmark, Sparkles } from 'lucide-react'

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

  const bank = settings.bankTransferDetails || {}
  const projects = settings.givingProjects || []

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-20">
      <section className="bg-[#0B5190] py-14 text-[#FFFFFF]">
        <div className="container mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E31D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Utoaji na Miradi ya Huduma' : 'Give Online & Kingdom Projects'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#FFFFFF]/90">
            {lang === 'sw'
              ? 'Toa zaka, sadaka au mchango wa ujenzi kwa urahisi kupitia M-Pesa, Mixx by Yas, Airtel Money, kadi ya benki, au uhamisho wa benki.'
              : 'Partner with Success Chapel in Dodoma, Dar es Salaam, and the nations through M-Pesa, Mixx by Yas, Airtel Money, Visa/Mastercard, or direct bank transfer.'}
          </p>
        </div>
      </section>

      {/* Active Ministry Projects (Rescued from successchapel.or.tz/give/ & managed in CMS ChurchSettings) */}
      {projects.length > 0 && (
        <section className="container mx-auto mt-10">
          <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ED8D37]">
            <Sparkles className="h-4 w-4" />
            <span>{lang === 'sw' ? 'Miradi ya Ufalme wa Mungu' : 'Active Kingdom Projects'}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id || project.title}
                className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <HeartHandshake className="h-5 w-5 text-[#3086BA] shrink-0" />
                  <h2 className="mt-3 text-lg font-extrabold text-[#0B5190]">{project.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B5190]/80">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 sm:p-8 shadow-md">
          <GivingForm lang={lang} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-[#B8BCC1]/60 bg-[#FFFFFF] p-6 shadow-sm">
            <div className="flex items-center gap-2 text-[#0B5190] font-bold">
              <Landmark className="h-5 w-5 text-[#ED8D37]" />
              <h2>{lang === 'sw' ? 'Uhamisho wa Benki (Bank Transfer)' : 'Direct Bank Transfer'}</h2>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Bank</dt>
                <dd className="font-semibold text-[#0B5190]">
                  {bank.bankName || 'CRDB Bank Tanzania'}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Account Name</dt>
                <dd className="font-semibold text-[#0B5190]">
                  {bank.accountName || settings.churchName || 'Success of Christ Church'}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                <dt className="text-[#0B5190]/70">Account No.</dt>
                <dd className="font-mono font-bold text-[#0B5190]">
                  {bank.accountNumber || 'Set in CMS Church Settings'}
                </dd>
              </div>
              {bank.branchName && (
                <div className="flex justify-between gap-2 border-b border-[#B8BCC1]/35 pb-2">
                  <dt className="text-[#0B5190]/70">Branch</dt>
                  <dd className="font-semibold text-[#0B5190]">{bank.branchName}</dd>
                </div>
              )}
              {bank.swiftCode && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#0B5190]/70">SWIFT / BIC</dt>
                  <dd className="font-mono font-semibold text-[#0B5190]">{bank.swiftCode}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="rounded-2xl bg-[#0B5190] p-6 text-[#FFFFFF]">
            <h3 className="text-base font-bold text-[#F7E31D]">
              {lang === 'sw' ? 'Kwa Nini Tunatoa' : 'Why We Give'}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/90">
              &ldquo;Each of you should give what you have decided in your heart to give, not
              reluctantly or under compulsion, for God loves a cheerful giver.&rdquo; — 2
              Corinthians 9:7
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
