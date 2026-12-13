import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowLeft, Landmark } from 'lucide-react'

import { GivingForm } from '@/components/church/GivingForm'

export const dynamic = 'force-dynamic'

export default async function GivePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  let bank: {
    bankName?: string
    accountName?: string
    accountNumber?: string
    swiftCode?: string
    branchName?: string
  } = {}

  try {
    const payload = await getPayload({ config: configPromise })
    const settings = (await payload.findGlobal({
      slug: 'church-settings',
      locale: lang,
    })) as { bankTransferDetails?: typeof bank }
    bank = settings.bankTransferDetails || {}
  } catch {
    // fallback
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <section className="bg-[#0B1F3A] py-14 text-white">
        <div className="container mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Utoaji na Sadaka Mtandaoni' : 'Give Online'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200">
            {lang === 'sw'
              ? 'Toa zaka, sadaka au mchango wa ujenzi kwa urahisi kupitia M-Pesa, Mixx by Yas, Airtel Money, kadi ya benki, au uhamisho wa benki.'
              : 'Support the mission of Success Chapel in Dodoma, Dar es Salaam, and beyond through M-Pesa, Mixx by Yas, Airtel Money, Visa/Mastercard, or direct bank transfer.'}
          </p>
        </div>
      </section>

      <section className="container mx-auto -mt-6 relative z-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md">
          <GivingForm lang={lang} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-[#0B1F3A] font-bold">
              <Landmark className="h-5 w-5 text-[#9E720A]" />
              <h2>{lang === 'sw' ? 'Uhamisho wa Benki (Bank Transfer)' : 'Direct Bank Transfer'}</h2>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Bank</dt>
                <dd className="font-semibold text-[#0B1F3A]">{bank.bankName || 'CRDB Bank Tanzania'}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Account Name</dt>
                <dd className="font-semibold text-[#0B1F3A]">
                  {bank.accountName || 'Success of Christ Church'}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Account No.</dt>
                <dd className="font-mono font-bold text-[#0B1F3A]">
                  {bank.accountNumber || 'Set in CMS Church Settings'}
                </dd>
              </div>
              {bank.branchName && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Branch</dt>
                  <dd className="font-semibold text-[#0B1F3A]">{bank.branchName}</dd>
                </div>
              )}
              {bank.swiftCode && (
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">SWIFT / BIC</dt>
                  <dd className="font-mono font-semibold text-[#0B1F3A]">{bank.swiftCode}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white">
            <h3 className="text-base font-bold text-[#F5D061]">
              {lang === 'sw' ? 'Kwa Nini Tunatoa' : 'Why We Give'}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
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
